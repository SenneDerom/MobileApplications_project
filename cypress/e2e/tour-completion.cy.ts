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

function stubProgress(visitedCount: number, progressDelay = 0) {
  cy.intercept('GET', '**/rest/v1/steps**', (request) => {
    if (request.url.includes('information')) {
      request.alias = 'stepInfo';
      return request.reply({
        statusCode: 200,
        body: {
          ...stepRows(visitedCount)[15],
          information: 'Informatie over de laatste stop.',
        },
      });
    }

    request.alias = 'progress';
    return request.reply({
      statusCode: 200,
      delay: progressDelay,
      body: stepRows(visitedCount),
    });
  });
}

function stubSuccessfulSave() {
  cy.intercept('POST', '**/rest/v1/step_visits**', {
    statusCode: 201,
    body: [],
  }).as('saveVisit');
}

describe('001-tour-completion Story_001', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_001 AC-001: keeps the scan action when 15 of 16 stops are visited', () => {
    stubProgress(15);
    stubSuccessfulSave();

    cy.visit('/room/stop-16');
    cy.contains('Informatie over de laatste stop.').should('be.visible');
    cy.wait('@progress');

    cy.contains('Scan volgende QR-code').should('be.visible');
    cy.get('[data-testid="finish-tour-button"]').should('not.exist');
  });

  it('Story_001 AC-002: offers completion only after the database confirms all 16 visits', () => {
    stubProgress(16, 600);
    stubSuccessfulSave();

    cy.visit('/room/stop-16');
    cy.contains('Informatie over de laatste stop.').should('be.visible');
    cy.wait('@saveVisit');
    cy.get('[aria-label="Voortgang opslaan"]').should('be.visible');
    cy.get('[data-testid="finish-tour-button"]').should('not.exist');
    cy.wait('@progress');

    cy.contains('Rondleiding afronden').should('be.visible');
    cy.get('[data-testid="scan-next-button"]').should('not.exist');
  });

  it('Story_001 AC-003: keeps the stop readable and offers retry when saving fails', () => {
    stubProgress(16);
    let failSaves = true;
    cy.intercept('POST', '**/rest/v1/step_visits**', (request) => {
      if (failSaves) {
        request.reply({ forceNetworkError: true });
        return;
      }
      request.reply({ statusCode: 201, body: [] });
    });

    cy.visit('/room/stop-16');
    cy.contains('Informatie over de laatste stop.').should('be.visible');
    cy.contains('Je voortgang kon niet worden opgeslagen.').should('be.visible');
    cy.get('[data-testid="retry-visit-button"]').should('be.visible').then(($button) => {
      failSaves = false;
      cy.wrap($button).click();
    });
    cy.wait('@progress');

    cy.contains('Rondleiding afronden').should('be.visible');
    cy.get('[data-testid="scan-next-button"]').should('not.exist');
  });

  it('Story_001 edge: opens the scanner when the requested stop does not exist', () => {
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      request.reply({ statusCode: 200, body: [] });
    });

    cy.visit('/room/unknown-stop');
    cy.contains('Deze stop bestaat niet. Scan de QR-code opnieuw.').should('be.visible');
    cy.contains('Scan volgende QR-code').should('be.visible').click();

    cy.contains('Scan QR-code').should('be.visible');
    cy.contains('Code manueel invoeren').should('be.visible');
  });

  it('Story_001 edge: opens the scanner when the stop cannot be loaded', () => {
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      if (request.url.includes('information')) {
        request.reply({
          statusCode: 500,
          body: { message: 'Stubbed step load failure' },
        });
        return;
      }
      request.reply({ statusCode: 200, body: [] });
    });

    cy.visit('/room/stop-16');
    cy.contains('De stop kon niet geladen worden.').should('be.visible');
    cy.contains('Scan volgende QR-code').should('be.visible').click();

    cy.contains('Scan QR-code').should('be.visible');
    cy.contains('Code manueel invoeren').should('be.visible');
  });
});
