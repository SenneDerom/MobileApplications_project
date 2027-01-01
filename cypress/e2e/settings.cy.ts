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

function stubTourStops() {
  cy.intercept('GET', '**/rest/v1/steps**', {
    statusCode: 200,
    body: [
      { id: 1, qr_code: 'stop-1', title: 'Stop 1', location: 'D 1', step_visits: [] },
      { id: 2, qr_code: 'stop-2', title: 'Stop 2', location: 'D 2', step_visits: [] },
    ],
  });
}

function openSettings() {
  cy.visit('/account');
  waitUntilInteractive('password-change-button');
}

const apiVersionHeaders = { 'X-Supabase-Api-Version': '2024-01-01' };

function stubVerification(outcome: 'success' | 'incorrect', delay = 0) {
  cy.intercept('POST', '**/auth/v1/token**', (request) => {
    if (request.url.includes('grant_type=password')) {
      request.reply({
        delay,
        statusCode: outcome === 'success' ? 200 : 400,
        headers: apiVersionHeaders,
        body: outcome === 'success'
          ? stubSession
          : { code: 'invalid_credentials', message: 'Stubbed wrong password' },
      });
    }
  }).as('verifyPassword');
}

describe('Settings - change name', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_001 AC-001: shows the settings title, email, and ordered sections', () => {
    openSettings();

    cy.contains('Instellingen').should('be.visible');
    cy.contains('Ingelogd als visitor@example.test').should('be.visible');
    cy.get('body').invoke('text').then((text) => {
      const indexes = [
        text.indexOf('Profiel'),
        text.indexOf('Wachtwoord wijzigen'),
        text.indexOf('App'),
        text.indexOf('Account verwijderen'),
      ];
      expect(indexes.every((index) => index >= 0)).to.equal(true);
      expect(indexes).to.deep.equal([...indexes].sort((a, b) => a - b));
    });
  });

  it('opens from the tour and goes back to the tour', () => {
    stubTourStops();
    cy.visit('/tour');
    waitUntilInteractive('account-button');
    cy.get('[data-testid="account-button"]').click();
    cy.location('pathname').should('eq', '/account');
    cy.get('[aria-label="Terug"]').click();
    cy.location('pathname').should('eq', '/tour');
  });

  it('Story_001 AC-002: fills the profile field with the saved name', () => {
    openSettings();
    cy.get('[data-testid="profile-name-input"]').should('have.value', 'Testbezoeker');
  });

  it('Story_001 AC-003: disables the save action while saving and announces success', () => {
    cy.intercept('PUT', '**/auth/v1/user**', {
      statusCode: 200,
      delay: 400,
      body: {
        ...stubSession.user,
        user_metadata: { full_name: 'Nieuwe Bezoeker' },
      },
    }).as('saveProfileName');

    openSettings();
    cy.get('[data-testid="profile-name-input"]').clear().type('Nieuwe Bezoeker');
    cy.get('[data-testid="profile-save-button"]').click();
    cy.get('[data-testid="profile-save-button"]').should('have.attr', 'aria-disabled', 'true');
    cy.wait('@saveProfileName');
    cy.contains('Je naam is gewijzigd.')
      .scrollIntoView()
      .should('be.visible')
      .and('have.attr', 'role', 'alert')
      .and('have.attr', 'aria-live', 'assertive');
  });

  it('Story_001 AC-004: shows the changed name on the tour and after session restoration', () => {
    cy.intercept('PUT', '**/auth/v1/user**', {
      statusCode: 200,
      body: {
        ...stubSession.user,
        user_metadata: { full_name: 'Nieuwe Bezoeker' },
      },
    }).as('saveProfileName');
    stubTourStops();

    openSettings();
    cy.get('[data-testid="profile-name-input"]').clear().type('Nieuwe Bezoeker');
    cy.get('[data-testid="profile-save-button"]').click();
    cy.wait('@saveProfileName');
    cy.contains('Je naam is gewijzigd.').scrollIntoView().should('be.visible');

    cy.visit('/tour');
    cy.get('[data-testid="account-button"]')
      .should('have.attr', 'aria-label', 'Instellingen van Nieuwe Bezoeker');
    cy.reload();
    cy.get('[data-testid="account-button"]')
      .should('have.attr', 'aria-label', 'Instellingen van Nieuwe Bezoeker');
  });

  it('Story_001 AC-005: rejects empty and spaces-only names without updating the profile', () => {
    cy.intercept('PUT', '**/auth/v1/user**').as('invalidProfileUpdate');

    openSettings();
    cy.get('[data-testid="profile-name-input"]').clear();
    cy.get('[data-testid="profile-save-button"]').click();
    cy.contains('Vul je volledige naam in.').scrollIntoView().should('be.visible');

    cy.get('[data-testid="profile-name-input"]').type('   ');
    cy.get('[data-testid="profile-save-button"]').click();
    cy.contains('Vul je volledige naam in.').scrollIntoView().should('be.visible');
    cy.get('@invalidProfileUpdate.all').should('have.length', 0);
  });

  it('Story_001 AC-006: keeps the typed and saved names when the profile update fails', () => {
    cy.intercept('PUT', '**/auth/v1/user**', {
      statusCode: 500,
      body: { message: 'Stubbed profile failure' },
    }).as('failedProfileUpdate');
    stubTourStops();

    openSettings();
    cy.get('[data-testid="profile-name-input"]').clear().type('Niet opgeslagen');
    cy.get('[data-testid="profile-save-button"]').click();
    cy.wait('@failedProfileUpdate');
    cy.contains('Er ging iets mis. Controleer je internetverbinding en probeer opnieuw.')
      .scrollIntoView()
      .should('be.visible');
    cy.get('[data-testid="profile-name-input"]').should('have.value', 'Niet opgeslagen');

    cy.visit('/tour');
    cy.get('[data-testid="account-button"]')
      .should('have.attr', 'aria-label', 'Instellingen van Testbezoeker');
  });
});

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
    cy.get('[data-testid="new-password-input"]').type('1234567');
    cy.get('[data-testid="password-change-button"]').click();

    cy.contains('Je wachtwoord moet minstens 8 tekens lang zijn.').should('be.visible');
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

  it('Story_002 AC-015: does not call a lost password check an incorrect password', () => {
    cy.intercept('POST', '**/auth/v1/token**', (request) => {
      if (request.url.includes('grant_type=password')) request.reply({ forceNetworkError: true });
    }).as('lostPasswordVerification');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();
    cy.wait('@lostPasswordVerification');

    cy.contains('Er ging iets mis. Controleer je internetverbinding en probeer opnieuw.')
      .should('be.visible');
    cy.contains('Je huidige wachtwoord is fout.').should('not.exist');
  });

  it('Story_002 AC-015: reports a failed update and the old password still logs in', () => {
    stubVerification('success');
    cy.intercept('**/auth/v1/user**', {
      statusCode: 400,
      headers: apiVersionHeaders,
      body: { code: 'weak_password', message: 'Stubbed update failure' },
    }).as('failedUpdate');
    cy.intercept('POST', '**/auth/v1/logout**', { statusCode: 204, body: '' });

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();
    cy.wait('@verifyPassword');
    cy.wait('@failedUpdate');

    cy.contains('Kies een sterker wachtwoord van minstens 8 tekens.').should('be.visible');
    cy.contains('Stubbed update failure').should('not.exist');

    stubTourStops();
    cy.visit('/tour');
    cy.get('[data-testid="logout-button"]').click();
    cy.contains('Welkom op Campus Connect').should('be.visible');

    cy.visit('/login');
    waitUntilInteractive('login-button');
    cy.intercept('POST', '**/auth/v1/token**', {
      statusCode: 200,
      headers: apiVersionHeaders,
      body: stubSession,
    }).as('oldPasswordLogin');
    cy.get('[data-testid="email-input"]').type('visitor@example.test');
    cy.get('[data-testid="password-input"]').type('old-password');
    cy.get('[data-testid="login-button"]').click();
    cy.wait('@oldPasswordLogin');
    cy.location('pathname').should('eq', '/explanation');
  });

  it('Story_002 AC-016: logs out and verifies the new password through the login screen', () => {
    let acceptedPassword = 'old-password';
    stubVerification('success');
    cy.intercept('PUT', '**/auth/v1/user**', (request) => {
      acceptedPassword = 'new-password';
      request.reply({
        statusCode: 200,
        body: stubSession.user,
      });
    }).as('updatePassword');

    openSettings();
    cy.get('[data-testid="current-password-input"]').type('old-password');
    cy.get('[data-testid="new-password-input"]').type('new-password');
    cy.get('[data-testid="password-change-button"]').click();
    cy.wait('@verifyPassword');
    cy.wait('@updatePassword');
    cy.location('pathname').should('eq', '/account');
    cy.contains('Ingelogd als visitor@example.test').scrollIntoView().should('be.visible');

    stubTourStops();
    cy.intercept('POST', '**/auth/v1/logout**', { statusCode: 204, body: '' });
    cy.visit('/tour');
    cy.get('[data-testid="logout-button"]').click();
    cy.contains('Welkom op Campus Connect').should('be.visible');

    cy.visit('/login');
    waitUntilInteractive('login-button');
    cy.intercept('POST', '**/auth/v1/token**', (request) => {
      const body = request.body as { password?: string };
      const accepted = body.password === acceptedPassword;
      request.reply({
        statusCode: accepted ? 200 : 400,
        headers: apiVersionHeaders,
        body: accepted ? stubSession : { code: 'invalid_credentials', message: 'Stubbed invalid credentials' },
      });
    }).as('screenLogin');

    cy.get('[data-testid="email-input"]').type('visitor@example.test');
    cy.get('[data-testid="password-input"]').type('old-password');
    cy.get('[data-testid="login-button"]').click();
    cy.wait('@screenLogin');
    cy.contains('E-mailadres of wachtwoord is fout.').should('be.visible');
    cy.location('pathname').should('eq', '/login');

    cy.get('[data-testid="password-input"]').clear().type('new-password');
    cy.get('[data-testid="login-button"]').click();
    cy.wait('@screenLogin');
    cy.location('pathname').should('eq', '/explanation');
  });

});

describe('Settings - unauthenticated', () => {
  it('Story_001 AC-009, Story_002 AC-019, Story_003 AC-028: redirects an unauthenticated visitor to login', () => {
    cy.visit('/account');
    cy.location('pathname').should('eq', '/login');
  });
});

describe('Settings - vibration', () => {
  beforeEach(() => {
    installStubbedSession();
  });

  it('Story_003 AC-020: switches vibration on by default', () => {
    cy.clearLocalStorage('campus-connect.vibration-enabled');
    openSettings();
    cy.contains('App').scrollIntoView().should('be.visible');
    cy.get('[data-testid="vibration-switch"]')
      .should('be.visible')
      .should('have.attr', 'role', 'switch')
      .should('have.attr', 'aria-checked', 'true');
  });

  it('Story_003 AC-021: saves both switch states on the device', () => {
    openSettings();
    cy.get('[data-testid="vibration-switch"]').click();
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'false');
    cy.window().its('localStorage')
      .invoke('getItem', 'campus-connect.vibration-enabled')
      .should('eq', 'false');
    cy.get('[data-testid="vibration-switch"]').click();
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'true');
    cy.window().its('localStorage')
      .invoke('getItem', 'campus-connect.vibration-enabled')
      .should('eq', 'true');
    cy.reload();
    waitUntilInteractive('password-change-button');
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'true');
  });

  it('Story_003 AC-022: keeps the setting after a real logout and screen-based login', () => {
    stubTourStops();
    cy.intercept('POST', '**/auth/v1/logout**', { statusCode: 204, body: '' });
    openSettings();
    cy.get('[data-testid="vibration-switch"]').click();
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'false');

    cy.visit('/tour');
    cy.get('[data-testid="logout-button"]').click();
    cy.contains('Welkom op Campus Connect').should('be.visible');

    cy.visit('/login');
    waitUntilInteractive('login-button');
    cy.intercept('POST', '**/auth/v1/token**', {
      statusCode: 200,
      headers: apiVersionHeaders,
      body: stubSession,
    }).as('loginAfterLogout');
    cy.get('[data-testid="email-input"]').type('visitor@example.test');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();
    cy.wait('@loginAfterLogout');
    cy.location('pathname').should('eq', '/explanation');

    cy.visit('/account');
    waitUntilInteractive('password-change-button');
    cy.get('[data-testid="vibration-switch"]').should('have.attr', 'aria-checked', 'false');
  });

  it('Story_003 AC-026: exposes the switch label and checked state', () => {
    openSettings();
    cy.get('[data-testid="vibration-switch"]')
      .scrollIntoView()
      .should('be.visible')
      .should('have.attr', 'aria-label', 'Trillen bij scannen')
      .and('have.attr', 'aria-checked', 'true');
  });

  it('Story_003 AC-024: a valid code typed by hand does not vibrate', () => {
    cy.intercept('GET', '**/rest/v1/steps**', (request) => {
      if (request.url.includes('information')) {
        request.reply({
          statusCode: 200,
          body: {
            id: 1,
            qr_code: 'stop-1',
            title: 'Stop 1',
            location: 'D 1',
            information: 'Informatie over stop 1.',
            step_visits: [],
          },
        });
        return;
      }
      request.reply({
        statusCode: 200,
        body: [
          { id: 1, qr_code: 'stop-1', title: 'Stop 1', location: 'D 1', step_visits: [] },
          { id: 2, qr_code: 'stop-2', title: 'Stop 2', location: 'D 2', step_visits: [] },
        ],
      });
    });
    let vibrationCalls = 0;
    installStubbedSession();
    cy.visit('/scan');
    cy.window().then((browserWindow) => {
      Object.defineProperty(browserWindow.navigator, 'vibrate', {
        configurable: true,
        value: () => {
          vibrationCalls += 1;
          return true;
        },
      });
    });
    cy.contains('Code manueel invoeren').click();
    cy.get('[aria-label="Code van de stop"]').type('stop-1');
    cy.get('[aria-label="Open stop"]').click();

    cy.location('pathname').should('eq', '/room/stop-1');
    cy.then(() => expect(vibrationCalls).to.equal(0));
  });
});
