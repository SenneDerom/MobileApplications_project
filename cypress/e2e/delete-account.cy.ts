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

function stubTour() {
  cy.intercept('GET', '**/rest/v1/steps**', {
    statusCode: 200,
    body: [
      { id: 1, qr_code: 'stop-1', title: 'Stop 1', location: 'D 1', step_visits: [{ step_id: 1 }] },
      { id: 2, qr_code: 'stop-2', title: 'Stop 2', location: 'D 2', step_visits: [] },
    ],
  });
}

// Stubbed, so no test ever deletes a real account.
function stubDeleteAccount(statusCode: number) {
  cy.intercept('POST', '**/rest/v1/rpc/delete_own_account', {
    statusCode,
    body: statusCode >= 400 ? { message: 'Stubbed delete failure' } : '',
  }).as('deleteAccount');
  cy.intercept('POST', '**/auth/v1/logout**', { statusCode: 204, body: '' });
}

describe('Account deletion', () => {
  beforeEach(() => {
    installStubbedSession();
    stubTour();
  });

  it('opens the account page from the tour and shows who is logged in', () => {
    stubDeleteAccount(204);

    cy.visit('/tour');
    cy.get('[data-testid="account-button"]').should('be.visible').click();

    cy.location('pathname').should('eq', '/account');
    cy.contains('Ingelogd als visitor@example.test').should('be.visible');
    cy.get('[data-testid="delete-account-button"]').scrollIntoView().should('be.visible');
  });

  it('asks for confirmation and deletes nothing when the visitor cancels', () => {
    stubDeleteAccount(204);

    cy.visit('/account');
    cy.get('[data-testid="delete-account-button"]').click();
    cy.contains('Weet je het zeker?').should('be.visible');
    cy.get('[data-testid="cancel-delete-button"]').click();

    cy.contains('Weet je het zeker?').should('not.exist');
    cy.get('[data-testid="delete-account-button"]').should('be.visible');
    cy.get('@deleteAccount.all').should('have.length', 0);
  });

  it('deletes the account after confirmation and logs the visitor out', () => {
    stubDeleteAccount(204);

    cy.visit('/account');
    cy.get('[data-testid="delete-account-button"]').click();
    cy.get('[data-testid="confirm-delete-button"]').click();
    cy.wait('@deleteAccount');

    cy.contains('Welkom op Campus Connect').should('be.visible');
    cy.location('pathname').should('eq', '/');
    cy.get('@deleteAccount.all').should('have.length', 1);

    // The saved session is gone too, so a protected page asks to log in again.
    cy.visit('/account');
    cy.location('pathname').should('eq', '/login');
  });

  it('shows a Dutch error and keeps the visitor logged in when deleting fails', () => {
    stubDeleteAccount(500);

    cy.visit('/account');
    cy.get('[data-testid="delete-account-button"]').click();
    cy.get('[data-testid="confirm-delete-button"]').click();
    cy.wait('@deleteAccount');

    cy.contains('Er ging iets mis. Controleer je internetverbinding en probeer opnieuw.').should('be.visible');
    cy.contains('Stubbed delete failure').should('not.exist');
    cy.get('[data-testid="confirm-delete-button"]').should('be.visible');

    cy.visit('/tour');
    cy.contains('Testbezoeker').should('be.visible');
  });
});

describe('Account page without login', () => {
  it('redirects to the login screen', () => {
    cy.visit('/account');
    cy.location('pathname').should('eq', '/login');
  });
});
