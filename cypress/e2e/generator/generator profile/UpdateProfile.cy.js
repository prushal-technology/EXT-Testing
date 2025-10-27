describe("Update Profile Test", () => {
  beforeEach(() => {
    // Ignore uncaught exceptions
    Cypress.on("uncaught:exception", () => false);

    // Visit and login
    cy.visit("https://test.ext.exgglobal.com/");
    cy.fixture("loginDetails").then((users) => {
      const user = users[0];
      cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
        .should("be.visible")
        .type(user.email);

      cy.get('input[placeholder="Enter your password"]', { timeout: 10000 })
        .should("be.visible")
        .type(user.password);

      cy.contains("label", user.role, { timeout: 10000 }).click();

      cy.get('button[type="submit"]', { timeout: 10000 }).click();

      cy.url({ timeout: 10000 }).should("include", "/dashboard");
    });
  });

  it("should update profile information", () => {
    // Navigate to Profile
    cy.contains("a", "Profile", { timeout: 10000 })
      .should("be.visible")
      .click();

    cy.url({ timeout: 10000 }).should("include", "/generator/profile");

    // Click Edit Profile button
    cy.contains("button", "Edit Profile", { timeout: 10000 })
      .should("be.visible")
      .click();

    // Update profile field using ID
    cy.get("#company_representative", { timeout: 10000 })
      .should("be.visible")
      .clear()
      .type("New Company Representative");

    cy.contains("button", "Save Changes", { timeout: 10000 })
      .should("be.visible")
      .click();

  });
});
