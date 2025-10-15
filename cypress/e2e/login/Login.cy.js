// Login Test
describe("Login Test", () => {
  it("should type email, password and login as Generator", () => {
    cy.visit("https://test.ext.exgglobal.com/");

    cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
      .should("be.visible")
      .type("dummygenerator3@exgglobal.com");

    cy.get('input[placeholder="Enter your password"]', { timeout: 10000 })
      .should("be.visible")
      .type("Password");

    cy.contains("label", "Generator").click();
    cy.get('button[type="submit"]').click();

    // Optional: Verify login success
    cy.url().should("include", "/dashboard");
  });
});
