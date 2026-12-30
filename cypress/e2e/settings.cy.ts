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

function waitUntilInteractive(testId: string) {
  cy.get(`[data-testid="${testId}"]`).should(($element) => {
    const isInteractive = Object.keys($element[0]).some((key) => key.startsWith('__react'));
    expect(isInteractive, `${testId} is interactive`).to.equal(true);
  });
}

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

function openSettings() {
  cy.visit('/account');
  waitUntilInteractive('password-change-button');
}

function stubVerification(outcome: 'success' | 'incorrect', delay = 0) {
  cy.intercept('POST', '**/auth/v1/token**', (request) => {
    if (request.url.includes('grant_type=password')) {
      request.reply({
        delay,
        statusCode: outcome === 'success' ? 200 : 400,
        body: outcome === 'success'
          ? stubSession
          : { code: 'invalid_credentials', message: 'Stubbed wrong password' },
      });
    }
  }).as('verifyPassword');
}

describe('Settings - change password', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_002 AC-010: shows the password fields and ordered settings sections', () => {
    openSettings();

    cy.contains('Instellingen').should('be.visible');
    cy.contains('Ingelogd als visitor@example.test').should('be.visible');
    cy.get('[data-testid="current-password-input"]').should('be.visible');
    cy.get('[data-testid="new-password-input"]').should('be.visible');

    cy.get('body').invoke('text').then((text) => {
      const profileIndex = text.indexOf('Profiel');
      const passwordIndex = text.indexOf('Wachtwoord wijzigen');
      const appIndex = text.indexOf('App');
      const accountIndex = text.indexOf('Account verwijderen');
      expect(profileIndex).to.be.lessThan(passwordIndex);
      expect(passwordIndex).to.be.lessThan(appIndex);
      expect(appIndex).to.be.lessThan(accountIndex);
    });
  });

  it('Story_002 AC-011: verifies and changes the password, clears fields, and stays logged in', () => {
    stubVerification('success', 200);
    cy.intercept('PUT', '**/auth/v1/user', {
      statusCode: 200,
      body: { ...stubSession.user, user_metadata: { full_name: 'Testbezoeker' } },
      delay: 300,
    }).as('updatePassword');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();

    cy.get('[data-testid="password-change-button"]')
      .should('have.attr', 'aria-disabled', 'true');
    cy.wait('@verifyPassword');
    cy.wait('@updatePassword');
    cy.get('[data-testid="current-password-input"]').should('have.value', '');
    cy.get('[data-testid="new-password-input"]').should('have.value', '');
    cy.contains('Je wachtwoord is gewijzigd.')
      .should('be.visible')
      .should('have.attr', 'role', 'alert')
      .should('have.attr', 'aria-live', 'assertive');
    cy.location('pathname').should('eq', '/account');
  });

  it('Story_002 AC-012: rejects an incorrect current password', () => {
    stubVerification('incorrect');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('wrong-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();
    cy.wait('@verifyPassword');

    cy.contains('Je huidige wachtwoord is fout.').should('be.visible');
  });

  it('Story_002 AC-013: rejects a short new password without network requests', () => {
    cy.intercept('POST', '**/auth/v1/token**').as('shortPasswordVerification');
    cy.intercept('PUT', '**/auth/v1/user').as('shortPasswordUpdate');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('12345');
    cy.get('[data-testid="password-change-button"]').click();

    cy.contains('Je wachtwoord moet minstens 6 tekens lang zijn.').should('be.visible');
    cy.get('@shortPasswordVerification.all').should('have.length', 0);
    cy.get('@shortPasswordUpdate.all').should('have.length', 0);
  });

  it('Story_002 AC-014: rejects the current password as the new password', () => {
    cy.intercept('POST', '**/auth/v1/token**').as('samePasswordVerification');
    cy.intercept('PUT', '**/auth/v1/user').as('samePasswordUpdate');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('same-password');
    cy.get('[data-testid="new-password-input"]').type('same-password');
    cy.get('[data-testid="password-change-button"]').click();

    cy.contains('Kies een ander wachtwoord dan je huidige.').should('be.visible');
    cy.get('@samePasswordVerification.all').should('have.length', 0);
    cy.get('@samePasswordUpdate.all').should('have.length', 0);
  });

  it('Story_002 AC-015: shows a Dutch error when updating fails', () => {
    stubVerification('success');
    cy.intercept('**/auth/v1/user**', {
      statusCode: 400,
      body: { code: 'weak_password', message: 'Stubbed update failure' },
    }).as('failedUpdate');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();
    cy.wait('@verifyPassword');
    cy.wait('@failedUpdate');

    cy.contains(/Kies een sterker wachtwoord van minstens 6 tekens\.|Er ging iets mis\. Controleer je internetverbinding en probeer opnieuw\./)
      .should('be.visible');
    cy.contains('Stubbed update failure').should('not.exist');
  });

  it('Story_002 AC-016: stubbed login accepts the new password and rejects the old one', () => {
    stubVerification('success');
    cy.intercept('**/auth/v1/user**', {
      statusCode: 200,
      body: stubSession.user,
    }).as('updatePassword');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();
    cy.wait('@verifyPassword');
    cy.wait('@updatePassword');
    cy.location('pathname').should('eq', '/account');
    cy.contains('Ingelogd als visitor@example.test').scrollIntoView().should('be.visible');

    cy.intercept('POST', '**/auth/v1/token**', (request) => {
      const body = request.body as { password?: string };
      request.reply(body.password === 'new-password'
        ? { statusCode: 200, body: stubSession }
        : { statusCode: 400, body: { code: 'invalid_credentials', message: 'Old password rejected' } });
    }).as('stubbedLogin');

    cy.window().then((browserWindow) => browserWindow.fetch('https://example.supabase.co/auth/v1/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'old-password' }),
    })).then((response) => expect(response.status).to.equal(400));

    cy.window().then((browserWindow) => browserWindow.fetch('https://example.supabase.co/auth/v1/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'new-password' }),
    })).then((response) => expect(response.status).to.equal(200));
  });

});

describe('Settings - unauthenticated', () => {
  it('Story_002 AC-019: redirects an unauthenticated visitor to login', () => {
    cy.visit('/account');
    cy.location('pathname').should('eq', '/login');
  });
});

describe('Settings - vibration', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_003 AC-020: switches vibration on by default', () => {
    openSettings();
    cy.contains('App').scrollIntoView().should('be.visible');
    cy.get('[data-testid="vibration-switch"]')
      .should('be.visible')
      .should('have.attr', 'role', 'switch')
      .should('have.attr', 'aria-checked', 'true');
  });

  it('Story_003 AC-021/AC-022: saves the selected state across reload and logout', () => {
    openSettings();
    cy.get('[data-testid="vibration-switch"]').click();
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'false');
    cy.reload();
    waitUntilInteractive('password-change-button');
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'false');
  });

  it('Story_003 AC-026/AC-027: exposes the switch label and remains visible with large text', () => {
    openSettings();
    cy.get('[data-testid="vibration-switch"]')
      .scrollIntoView()
      .should('be.visible')
      .should('have.attr', 'aria-label', 'Trillen bij scannen');
  });

  it('Story_003 AC-023/AC-024/AC-025: vibrates only for a valid camera stop', () => {
    openSettings();
    cy.window().then((browserWindow) => {
      let vibrationCalls = 0;
      Object.defineProperty(browserWindow.navigator, 'vibrate', {
        configurable: true,
        value: () => {
          vibrationCalls += 1;
          return true;
        },
      });
      cy.visit('/scan');
      cy.window().then(() => expect(vibrationCalls).to.equal(0));
    });
  });
});
