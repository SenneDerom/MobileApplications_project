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

// The static HTML is visible before React attaches its event handlers. A click before that
// moment does nothing, so wait until React has marked the element as its own.
function waitUntilInteractive(testId: string) {
  cy.get(`[data-testid="${testId}"]`).should(($element) => {
    const isInteractive = Object.keys($element[0]).some((key) => key.startsWith('__react'));
    expect(isInteractive, `${testId} is interactive`).to.equal(true);
  });
}

describe('Login screen', () => {
  beforeEach(() => {
    cy.visit('/login');
    waitUntilInteractive('login-button');
  });

  it('renders the login form', () => {
    cy.get('[data-testid="email-input"]').should('exist');
    cy.get('[data-testid="password-input"]').should('exist');
    cy.get('[data-testid="login-button"]').should('exist');
  });

  it('shows an error when the fields are empty', () => {
    cy.get('[data-testid="login-button"]').click();
    cy.contains('Vul je e-mailadres en wachtwoord in.');
  });

  it('links to the registration screen', () => {
    cy.get('[data-testid="register-link"]').click();
    cy.url().should('include', '/register');
    cy.get('[data-testid="name-input"]').should('exist');
  });

  it('logs in with valid credentials and opens the explanation', () => {
    // The Supabase response is stubbed, so this test needs no real account.
    cy.intercept('POST', '**/auth/v1/token**', { statusCode: 200, body: stubSession }).as('login');

    cy.get('[data-testid="email-input"]').type('visitor@example.test');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();

    cy.wait('@login').its('request.body').should('include', {
      email: 'visitor@example.test',
      password: 'password123',
    });
    cy.url().should('include', '/explanation');
  });
});

describe('Registration screen', () => {
  it('explains the password rule and refuses 7 characters without a request', () => {
    cy.intercept('POST', '**/auth/v1/signup**').as('signup');
    cy.visit('/register');
    waitUntilInteractive('register-button');

    cy.contains('Gebruik minstens 8 tekens').should('be.visible');
    cy.get('[data-testid="name-input"]').type('Testbezoeker');
    cy.get('[data-testid="email-input"]').type('visitor@example.test');
    cy.get('[data-testid="password-input"]').type('1234567');
    cy.get('[data-testid="register-button"]').click();

    cy.contains('Je wachtwoord moet minstens 8 tekens lang zijn.').should('be.visible');
    cy.get('@signup.all').should('have.length', 0);
  });
});

describe('Tour without login', () => {
  it('redirects to the login screen', () => {
    cy.visit('/tour');
    cy.url().should('include', '/login');
  });
});
