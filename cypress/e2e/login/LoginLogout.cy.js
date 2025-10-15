describe("Login and Logout Test with Fixture", () => {
  // Ignore uncaught exceptions from the app
  Cypress.on("uncaught:exception", (err, runnable) => {
    return false; // Prevents Cypress from failing the test
  });

  it("should login and logout for multiple users", () => {
    cy.fixture("loginDetails").then((users) => {
      users.forEach((user) => {
        // Visit login page for each user
        cy.visit("https://test.ext.exgglobal.com/");

        // Login
        cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
          .should("be.visible")
          .type(user.email);

        cy.get('input[placeholder="Enter your password"]', { timeout: 10000 })
          .should("be.visible")
          .type(user.password);

        cy.contains("label", user.role).click();
        cy.get('button[type="submit"]').click();

        // Verify login success
        cy.url({ timeout: 10000 }).should("include", "/dashboard");

        // Navigate to Profile
        cy.contains("a", "Profile", { timeout: 10000 })
          .should("be.visible")
          .click();
        cy.url({ timeout: 10000 }).should("include", "/profile");

        // Logout
        cy.contains("button", "Log out", { timeout: 10000 })
          .should("be.visible")
          .click();

        // Optional wait between iterations
        cy.wait(500);
      });
    });
  });
});
