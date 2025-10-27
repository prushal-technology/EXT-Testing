
// Find Consumer and Send Quotation Test 
describe("Find Consumer", () => {
  it("should login and navigate to Portfolio", () => {
    cy.visit("https://test.ext.exgglobal.com/");

    // Login
    cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
      .should("be.visible")
      .type("dummygenerator3@exgglobal.com");

    cy.get('input[placeholder="Enter your password"]', { timeout: 10000 })
      .should("be.visible")
      .type("Password");

    cy.contains("label", "Generator").click();
    cy.get('button[type="submit"]').click();

    // Navigate to Portfolio
    cy.contains("a", "Portfolio").click();
    cy.url().should("include", "/generator/portfolio");

    // Click Find Consumer button
    cy.contains("button", "Find Consumer").click();

    cy.get("tbody tr:visible")
      .filter((index, el) => {
        const tds = Array.from(el.querySelectorAll("td")).map((td) =>
          td.innerText.trim()
        );
        const consumerId = tds[1];
        const demand = tds[3];
        return consumerId === "CUD9303" && demand === "30";
      })
      .first()
      .find(".ant-radio")
      .click({ force: true });

    cy.contains("button", "Next").click();

    cy.get(".ant-spin", { timeout: 90000 }).should("not.exist");

    // Then wait for the table to render then click Initiate Quotation button
    cy.get(".ant-table-tbody tr:visible:not(.ant-table-measure-row)", {
      timeout: 60000,
    })
      .should("contain.text", "IPP3925S1W1")
      .first()
      .contains("button", "Initiate Quotation", { timeout: 20000 })
      .click({ force: true });

    // Scroll inside the modal to the bottom
    cy.get(".ant-modal-body", { timeout: 30000 })
      .scrollTo("bottom", { ensureScrollable: false })
      .then(() => {
        cy.contains("button", "Send Quotation", { timeout: 30000 })
          .scrollIntoView()
          .should("be.visible")
          .click({ force: true });
      });

      cy.get(".ant-modal-body", { timeout: 30000 })
      .scrollTo("bottom", { ensureScrollable: false })
      .then(() => {
        cy.contains("button", "Send to Consumer", { timeout: 30000 })
          .scrollIntoView()
          .should("be.visible")
          .click({ force: true });
      });
  });
});
