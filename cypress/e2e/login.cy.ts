describe('Login screen', () => {
  beforeEach(() => {
    cy.visit('/login');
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
    // Replace with a test account from your Supabase project before running this test
    const testEmail = 'test@example.com';
    const testPassword = 'password123';

    cy.get('[data-testid="email-input"]').type(testEmail);
    cy.get('[data-testid="password-input"]').type(testPassword);
    cy.get('[data-testid="login-button"]').click();

    cy.url().should('include', '/explanation');
  });
});

describe('Tour without login', () => {
  it('redirects to the login screen', () => {
    cy.visit('/tour');
    cy.url().should('include', '/login');
  });
});
