describe("Header Buttons Test", () => {
  beforeEach(() => {
    // Ignore app exceptions so they don't fail the test
    Cypress.on("uncaught:exception", (err, runnable) => {
      return false;
    });

    // Visit and login using fixture
    cy.visit("https://test.ext.exgglobal.com/");
    cy.fixture("loginDetails").then((users) => {
      const user = users[0]; // use first user or loop if needed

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
    // Wait for header to load
    cy.get("header.header-component", { timeout: 15000 }).should("be.visible");

    // 🧍‍♂️ Click the username dynamically
    cy.get('header span[style*="cursor: pointer"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(2000); // wait 2 seconds for dropdown/profile menu to appear

    // 🔔 Click Notification icon
    cy.get('header img[alt="Notification"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(3000); // wait 3 seconds for notification panel to load

    // 💬 Click Chat icon
    cy.get('header img[alt="Chat"]', { timeout: 10000 })
      .should("be.visible")
      .click({ force: true });

    cy.wait(3000); // wait 3 seconds for chat window to load
  });
});
