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

function stubSteps(visitedCount = 1, total = 2) {
  const stops = Array.from({ length: total }, (_, index) => {
    const id = index + 1;
    return {
      id,
      qr_code: `smoke-stop-${id}`,
      title: `Smoke stop ${id}`,
      location: `D ${id}`,
      step_visits: id <= visitedCount ? [{ step_id: id }] : [],
    };
  });

  cy.intercept('GET', '**/rest/v1/steps**', (request) => {
    if (request.url.includes('information')) {
      request.reply({
        statusCode: 200,
        body: {
          ...stops[0],
          information: 'Informatie over smoke stop 1.',
        },
      });
      return;
    }
    request.reply({ statusCode: 200, body: stops });
  });
  cy.intercept('POST', '**/rest/v1/step_visits**', {
    statusCode: 201,
    body: [],
  });
}

const viewports = [
  { name: 'small phone', width: 375, height: 667 },
  { name: 'large phone', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
];

describe('Campus Connect smoke test', () => {
  viewports.forEach(({ name, width, height }) => {
    it(`loads each current page on a ${name}`, () => {
      cy.viewport(width, height);

      cy.visit('/');
      cy.contains('Welkom op Campus Connect').should('be.visible');
      cy.contains('Registreren').should('be.visible');
      cy.contains('Inloggen').should('be.visible');

      cy.visit('/login');
      cy.contains('Inloggen').should('be.visible');
      cy.get('[data-testid="email-input"]').should('be.visible');
      cy.get('[data-testid="password-input"]').should('be.visible');
      cy.get('[data-testid="login-button"]').should('be.visible');

      cy.visit('/register');
      cy.contains('Account maken').should('be.visible');
      cy.get('[data-testid="name-input"]').should('be.visible');
      cy.get('[data-testid="email-input"]').should('be.visible');
      cy.get('[data-testid="password-input"]').should('be.visible');
      cy.get('[data-testid="register-button"]').should('be.visible');

      cy.visit('/explanation');
      cy.contains('Hoe werkt het?').should('be.visible');
      cy.contains('Zoek de QR-codes').should('be.visible');
      cy.contains('Scan met de app').should('be.visible');
      cy.contains('Geen vaste volgorde').should('be.visible');
      cy.contains('Neem je tijd').should('be.visible');
      cy.contains('Start de rondleiding').scrollIntoView().should('be.visible');
      cy.get('[data-testid="explanation-step-2"]').should('have.attr', 'role', 'button');

      installStubbedSession();
      stubSteps();

      cy.visit('/tour');
      cy.contains('Rondleiding').should('be.visible');
      cy.contains('Smoke stop 1').should('be.visible');
      cy.contains('Smoke stop 2').should('be.visible');
      cy.get('[data-testid="tour-stop-1"]').should('have.attr', 'role', 'button');
      cy.get('[data-testid="tour-stop-arrow-1"]').should('be.visible');
      cy.get('[data-testid="tour-stop-2"]').should('have.attr', 'role', 'listitem');
      cy.get('[data-testid="tour-stop-arrow-2"]').should('not.exist');

      cy.visit('/account');
      cy.contains('Instellingen').scrollIntoView().should('be.visible');
      cy.contains('Ingelogd als visitor@example.test').scrollIntoView().should('be.visible');
      cy.contains('Profiel').scrollIntoView().should('be.visible');
      cy.contains('Wachtwoord wijzigen').scrollIntoView().should('be.visible');
      cy.get('[data-testid="profile-name-input"]').scrollIntoView().should('be.visible');
      cy.get('[data-testid="current-password-input"]').scrollIntoView().should('be.visible');
      cy.get('[data-testid="new-password-input"]').scrollIntoView().should('be.visible');
      cy.contains('App').scrollIntoView().should('be.visible');
      cy.get('[data-testid="vibration-switch"]').scrollIntoView().should('be.visible');
      cy.contains('Trillen bij scannen').should('be.visible');
      cy.contains('Account verwijderen').scrollIntoView().should('be.visible');
      cy.get('[data-testid="delete-account-button"]').scrollIntoView().should('be.visible');

      cy.visit('/scan');
      cy.contains('Scan QR-code').should('be.visible');
      cy.contains('Zoek het witte blad met de QR-code').should('be.visible');
      cy.contains('Code manueel invoeren').should('be.visible');

      cy.visit('/room/smoke-stop-1');
      cy.contains('Smoke stop 1').should('be.visible');
      cy.contains('Informatie over smoke stop 1.').should('be.visible');
      cy.contains('Scan volgende QR-code').should('be.visible');

      stubSteps(16, 16);
      cy.visit('/tour-completed');
      cy.contains('Proficiat, rondleiding voltooid!').should('be.visible');
      cy.contains('16/16 stops bezocht').should('be.visible');
      cy.get('button, a, [role="tablist"]').should('not.exist');
    });
  });
});
