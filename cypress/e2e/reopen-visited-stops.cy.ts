export {};

const stubSession = {
  access_token: '******',
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: 4102444800,
  refresh_token: 'stubbed-refresh-token',
  user: {
    id: '00000000-0000-4000-8000-000000000001',
    aud: 'authenticated',
    role: 'authenticated',
    email: 'visitor@example.test',
    user_metadata: {full_name: 'Testbezoeker'},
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
  return Array.from({length: 16}, (_, index) => {
    const id = index + 1;
    return {
      id,
      qr_code: `stop-${id}`,
      title: `Stop ${id}`,
      location: `D ${id}`,
      step_visits: id <= visitedCount ? [{step_id: id}] : [],
    };
  });
}

function stubProgress(visitedCount: number, delay = 0) {
  cy.intercept('GET', '**/rest/v1/steps**', (request) => {
    if (request.url.includes('information')) {
      const id = request.url.match(/stop-(\d+)/)?.[1] ?? '1';
      const row = stepRows(visitedCount).find((stop) => stop.qr_code === `stop-${id}`) ?? stepRows(visitedCount)[0];
      request.reply({
        statusCode: 200,
        body: {...row, information: `Informatie over stop ${row.id}.`},
      });
      return;
    }
    request.alias = 'progress';
    request.reply({statusCode: 200, delay, body: stepRows(visitedCount)});
  });
  cy.intercept('POST', '**/rest/v1/step_visits**', {
    statusCode: 201,
    body: [],
  }).as('saveVisit');
}

describe('002-reopen-visited-stops Story_001', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_001 AC-001, AC-004: reopens a visited stop and preserves incomplete-tour progress', () => {
    stubProgress(3);

    cy.visit('/tour');
    cy.contains('3 van 16 stops bezocht').should('be.visible');
    cy.get('[data-testid="tour-stop-1"]').should('be.visible').click();
    cy.location('pathname').should('eq', '/room/stop-1');
    cy.contains('Informatie over stop 1.').should('be.visible');
    cy.wait('@saveVisit');
    cy.contains('Scan volgende QR-code').should('be.visible');
    cy.get('[aria-label="Terug"]').click();

    cy.location('pathname').should('eq', '/tour');
    // The click scrolled the list down, so scroll back up to the progress card.
    cy.contains('3 van 16 stops bezocht').scrollIntoView().should('be.visible');
    cy.contains('Scan volgende QR-code').should('not.exist');
  });

  it('Story_001 AC-002: announces visited cards as buttons and shows arrows', () => {
    stubProgress(3);

    cy.visit('/tour');
    cy.get('[data-testid="tour-stop-1"]')
      .should('have.attr', 'role', 'button')
      .and('have.attr', 'aria-label', 'Stop 1: Stop 1, lokaal D 1, bezocht');
    cy.get('[data-testid="tour-stop-arrow-1"]').should('be.visible');
  });

  it('Story_001 AC-003: leaves unvisited cards inactive and saves no visit', () => {
    stubProgress(3);
    cy.visit('/tour');

    cy.get('[data-testid="tour-stop-4"]')
      .should('have.attr', 'role', 'listitem')
      .and('have.attr', 'aria-label', 'Stop 4: Stop 4, lokaal D 4, nog niet bezocht');
    cy.get('[data-testid="tour-stop-arrow-4"]').should('not.exist');
    cy.get('[data-testid="tour-stop-4"]').click();

    cy.location('pathname').should('eq', '/tour');
    cy.get('@saveVisit.all').should('have.length', 0);
    // The click scrolled the list down, so scroll back up to the progress card.
    cy.contains('3 van 16 stops bezocht').scrollIntoView().should('be.visible');
  });

  it('Story_001 AC-005: makes a newly scanned stop openable', () => {
    let visitedCount = 2;
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      if (request.url.includes('information')) {
        request.reply({
          statusCode: 200,
          body: {...stepRows(visitedCount)[2], information: 'Informatie over stop 3.'},
        });
        return;
      }
      request.alias = 'progress';
      request.reply({statusCode: 200, body: stepRows(visitedCount)});
    });
    cy.intercept('POST', '**/rest/v1/step_visits**', (request) => {
      visitedCount = 3;
      request.reply({statusCode: 201, body: []});
    }).as('saveVisit');

    cy.visit('/tour');
    cy.get('[data-testid="tour-stop-arrow-3"]').should('not.exist');
    cy.get('[role="tab"][aria-label="Scan QR-code"]').click();
    cy.contains('Code manueel invoeren').click();
    cy.get('[aria-label="Code van de stop"]').type('stop-3');
    cy.get('[aria-label="Open stop"]').click();
    cy.wait('@saveVisit');
    cy.get('[aria-label="Terug"]').click();

    cy.location('pathname').should('eq', '/tour');
    cy.contains('3 van 16 stops bezocht').should('be.visible');
    cy.get('[data-testid="tour-stop-3"]').should('have.attr', 'role', 'button');
    cy.get('[data-testid="tour-stop-arrow-3"]').should('be.visible');
  });

  it('Story_001 AC-006: shows no openable stops or arrows before the first visit', () => {
    stubProgress(0);

    cy.visit('/tour');
    cy.contains('0 van 16 stops bezocht').should('be.visible');
    cy.get('[data-testid^="tour-stop-arrow-"]').should('not.exist');
    cy.get('[data-testid^="tour-stop-"][role="button"]').should('not.exist');
  });

  it('Story_001 AC-007: keeps every stop openable after completion', () => {
    stubProgress(16);

    cy.visit('/tour');
    cy.contains('16 van 16 stops bezocht').should('be.visible');
    cy.get('[data-testid^="tour-stop-arrow-"]').should('have.length', 16);
    cy.get('[data-testid^="tour-stop-"][role="button"]').should('have.length', 16);
  });

  it('Story_001 AC-008: keeps stop actions unavailable during loading and after a retryable load failure', () => {
    let progressRequests = 0;
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      progressRequests += 1;
      request.alias = 'progress';
      if (progressRequests === 1) {
        request.reply({statusCode: 500, delay: 300, body: {message: 'Stubbed progress failure'}});
        return;
      }
      request.reply({statusCode: 200, delay: 600, body: stepRows(3)});
    });

    cy.visit('/tour');
    cy.get('[aria-label="Laden"]').should('be.visible');
    cy.get('[data-testid^="tour-stop-arrow-"]').should('not.exist');
    cy.wait('@progress');
    cy.contains('De rondleiding kon niet geladen worden. Probeer het later opnieuw.').should('be.visible');
    cy.get('[data-testid="tour-progress-retry"]').should('be.visible');
    cy.get('[data-testid^="tour-stop-arrow-"]').should('not.exist');

    cy.get('[data-testid="tour-progress-retry"]').click();
    cy.get('[aria-label="Rondleiding laden"]').should('be.visible');
    cy.get('[data-testid^="tour-stop-arrow-"]').should('not.exist');
    cy.wait('@progress');
    cy.contains('3 van 16 stops bezocht').should('be.visible');
  });
});
