export {};

const stubSession = {
  access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ0ZXN0LXVzZXIiLCJleHAiOjQxMDI0NDQ4MDB9.signature',
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: 4102444800,
  refresh_token: 'stubbed-refresh-token',
  user: {
    id: '00000000-0000-4000-8000-000000000001',
    aud: 'authenticated',
    role: 'authenticated',
    email: 'visitor@example.test',
    user_metadata: { full_name: 'Testbezoeker' },
  },
};

function installStubbedSession() {
  cy.visit('/');
  cy.window().then((browserWindow) => {
    const bundleUrl = Array.from(browserWindow.document.scripts)
      .find((script) => script.src.includes('entry.bundle'))?.src;
    if (bundleUrl === undefined) throw new Error('Could not find the Expo web bundle.');

    return browserWindow.fetch(bundleUrl)
      .then((response) => response.text())
      .then((bundle) => {
        const projectRef = bundle.match(/https:\/\/([a-z0-9]+)\.supabase\.co/)?.[1];
        if (projectRef === undefined) throw new Error('Could not find the Supabase project reference.');
        browserWindow.localStorage.setItem(`sb-${projectRef}-auth-token`, JSON.stringify(stubSession));
      });
  });
}

function stepRows(visitedCount: number) {
  return Array.from({ length: 16 }, (_, index) => {
    const id = index + 1;
    return {
      id,
      qr_code: `stop-${id}`,
      title: `Stop ${id}`,
      location: `D ${id}`,
      step_visits: id <= visitedCount ? [{ step_id: id }] : [],
    };
  });
}

function stubProgress(visitedCount: number, delay = 0) {
  cy.intercept('POST', '**/rest/v1/step_visits**', {
    statusCode: 201,
    body: [],
  });
  cy.intercept('GET', '**/rest/v1/steps**', (request) => {
    if (request.url.includes('information')) {
      request.alias = 'stepInfo';
      return request.reply({
        statusCode: 200,
        body: {
          ...stepRows(visitedCount)[0],
          information: 'Informatie over stop 1.',
        },
      });
    }

    request.alias = 'progress';
    return request.reply({
      statusCode: 200,
      delay,
      body: stepRows(visitedCount),
    });
  });
}

function waitUntilInteractive(testId: string) {
  cy.get(`[data-testid="${testId}"]`).should(($element) => {
    const isInteractive = Object.keys($element[0]).some((key) => key.startsWith('__react'));
    expect(isInteractive, `${testId} is interactive`).to.equal(true);
  });
}

describe('001-tour-completion Story_002', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_002 AC-004, AC-005, AC-009: shows ordered completion content and database counts for 16/16 visits', () => {
    stubProgress(16, 500);

    cy.visit('/tour-completed');
    cy.get('[aria-label="Laden"]').should('be.visible');
    cy.get('[data-testid="tour-completed-title"]').should('not.exist');
    cy.wait('@progress');

    cy.get('[data-testid="tour-completed-check"]').should('be.visible')
      .and('have.css', 'background-color', 'rgb(255, 255, 255)');
    cy.get('[data-testid="tour-completed-check"]')
      .find('[aria-hidden="true"]')
      .should('have.css', 'color', 'rgb(227, 1, 71)');
    cy.get('[data-testid="tour-completed-check"]').parent()
      .should('have.css', 'align-items', 'center')
      .and('have.css', 'justify-content', 'center');
    cy.get('[data-testid="tour-completed-title"]')
      .should('be.visible')
      .and('contain.text', 'Proficiat, rondleiding voltooid!')
      .and('have.attr', 'role', 'heading')
      .and('have.css', 'color', 'rgb(255, 255, 255)');
    cy.get('[data-testid="tour-completed-title"]').should('have.css', 'text-align', 'center');
    cy.get('[data-testid="tour-completed-count"]')
      .should('be.visible')
      .and('have.text', '16/16 stops bezocht')
      .and('have.attr', 'aria-label', '16 van 16 stops bezocht');
    cy.get('[data-testid^="tour-completed-"]').then(($elements) => {
      expect(Array.from($elements, (element) => element.getAttribute('data-testid'))).to.deep.equal([
        'tour-completed-check',
        'tour-completed-title',
        'tour-completed-count',
      ]);
    });
    cy.get('[data-testid="tour-completed-title"]').parents().filter((_, element) => (
      Cypress.$(element).css('background-color') === 'rgb(227, 1, 71)'
    )).should('have.length.greaterThan', 0);
    cy.get('button, a, [role="tablist"]').should('not.exist');
  });

  it('Story_002 AC-006: redirects to the tour overview when only 15 of 16 stops are visited', () => {
    stubProgress(15);

    cy.visit('/tour-completed');
    cy.contains('15 van 16 stops bezocht').should('be.visible');
    cy.location('pathname').should('eq', '/tour');
    cy.get('[data-testid="tour-completed-title"]').should('not.exist');
    cy.contains('Rondleiding is voltooid').should('not.exist');
  });

  it('Story_002 AC-007: lets visitors reread stops after all 16 visits', () => {
    stubProgress(16);

    cy.visit('/tour');
    cy.contains('16 van 16 stops bezocht').should('be.visible');
    cy.contains('Rondleiding is voltooid. Je kunt de bezochte stops opnieuw bekijken.').should('be.visible');
    cy.get('[data-testid="tour-stop-1"]').should('be.visible');
    waitUntilInteractive('tour-stop-1');
    cy.get('[data-testid="tour-stop-1"]').click();

    cy.location('pathname').should('eq', '/room/stop-1');
    cy.get('[role="heading"]').contains('Stop 1').should('be.visible');
    cy.contains('Informatie over stop 1.').should('be.visible');
  });

  it('Story_002 AC-007: updates the tour overview after the last stop is scanned', () => {
    let visitedCount = 15;
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      const rows = stepRows(visitedCount);
      request.reply({
        statusCode: 200,
        body: request.url.includes('information')
          ? { ...rows[15], information: 'Informatie over de laatste stop.' }
          : rows,
      });
    });
    cy.intercept('POST', '**/rest/v1/step_visits**', (request) => {
      visitedCount = 16;
      request.reply({ statusCode: 201, body: [] });
    });

    cy.visit('/tour');
    cy.contains('15 van 16 stops bezocht').should('be.visible');
    cy.get('[role="tab"][aria-label="Scan QR-code"]').click();
    cy.contains('Code manueel invoeren').click();
    cy.get('[aria-label="Code van de stop"]').type('stop-16');
    cy.get('[aria-label="Open stop"]').click();
    cy.contains('Rondleiding afronden').should('be.visible');
    cy.get('[aria-label="Terug"]').click();

    cy.location('pathname').should('eq', '/tour');
    cy.contains('16 van 16 stops bezocht').should('be.visible');
    cy.contains('Rondleiding is voltooid. Je kunt de bezochte stops opnieuw bekijken.').should('be.visible');
  });

  it('Story_002 AC-007, AC-008: hides scanner controls until 16/16 progress is confirmed, then blocks scanning', () => {
    stubProgress(16, 500);

    cy.visit('/scan');
    cy.get('[aria-label="Laden"]').should('be.visible');
    cy.contains('Code manueel invoeren').should('not.exist');
    cy.wait('@progress');

    cy.contains('Rondleiding is voltooid').should('be.visible');
    cy.contains('Code manueel invoeren').should('not.exist');
    cy.contains('Scan QR-code').should('not.exist');
  });

  it('Story_002 AC-008: shows a retryable Dutch error when progress fails', () => {
    let progressRequests = 0;
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      progressRequests += 1;
      request.alias = 'progress';
      if (progressRequests === 1) {
        request.reply({ statusCode: 500, body: { message: 'Stubbed progress failure' } });
        return;
      }
      request.reply({ statusCode: 200, body: stepRows(16) });
    });

    cy.visit('/tour-completed');
    cy.wait('@progress');
    cy.contains('De voortgang kon niet gecontroleerd worden. Probeer het opnieuw.').should('be.visible');
    cy.get('[data-testid="tour-completed-title"]').should('not.exist');

    cy.get('[data-testid="tour-progress-retry"]').click();
    cy.contains('16 van 16 stops bezocht').should('be.visible');
    cy.contains('Rondleiding is voltooid. Je kunt de bezochte stops opnieuw bekijken.').should('be.visible');
    cy.get('[data-testid="tour-completed-title"]').should('not.exist');
  });
});

describe('001-tour-completion Story_002 authentication', () => {
  it('Story_002 AC-006: redirects visitors without a session to login', () => {
    cy.visit('/tour-completed');
    cy.url().should('include', '/login');
    cy.get('[data-testid="tour-completed-title"]').should('not.exist');
  });
});
