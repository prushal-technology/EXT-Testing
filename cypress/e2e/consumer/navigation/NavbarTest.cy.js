describe("Header Buttons Test", () => {
  beforeEach(() => {
    // Ignore app exceptions so they don't fail the test
    Cypress.on("uncaught:exception", (err, runnable) => {
      return false;
    });

    // Visit and login using fixture
    cy.visit("https://test.ext.exgglobal.com/");
    cy.fixture("loginDetails").then((users) => {
      const user = users[3]; 

      cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
        .should("be.visible")
        .type(user.email);

      cy.get('input[placeholder="Enter your password"]', { timeout: 10000 })
        .should("be.visible")
        .type(user.password);

      cy.contains("label", user.role).click();
      cy.get('button[type="submit"]').click();

      cy.url().should("include", "/dashboard");
    });
  });

  it("should click all header interactive elements dynamically with delays", () => {
    cy.get("header.header-component", { timeout: 15000 }).should("be.visible");

    cy.get('header span[style*="cursor: pointer"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(2000); 

    cy.get('header img[alt="Notification"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(3000); 

    cy.get('header img[alt="Chat"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(3000); 
  });
});
