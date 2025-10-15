describe("Sidebar Test", () => {
  it("should Navigate to all sidebar buttons", () => {
    cy.visit("https://test.ext.exgglobal.com/");

    // Login
    cy.get('input[placeholder="Enter your email"]', { timeout: 15000 })
      .should("be.visible")
      .type("dummygenerator3@exgglobal.com");

    cy.get('input[placeholder="Enter your password"]', { timeout: 15000 })
      .should("be.visible")
      .type("Password");

    cy.contains("label", "Generator", { timeout: 10000 }).click();
    cy.get('button[type="submit"]', { timeout: 10000 }).click();

    // Verify login success
    cy.url({ timeout: 15000 }).should("include", "/dashboard");

    // Navigate sidebar with explicit wait for content to appear
    cy.contains("a", "Portfolio", { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 10000 }).should("include", "/generator/portfolio");

    cy.contains("a", "Find Consumer", { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 10000 }).should("include", "/generator/matching-consumer");

    cy.contains("a", "Capacity Sizing", { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 10000 }).should("include", "/generator/GeneratorInput");

    cy.contains("a", "Transaction Window", { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 10000 }).should("include", "/transaction-page");

    cy.contains("a", "Offers", { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 10000 }).should("include", "/offers");

    cy.contains("a", "Profile", { timeout: 10000 })
      .should("be.visible")
      .click();
    cy.url({ timeout: 10000 }).should("include", "/generator/profile");
  });
});
