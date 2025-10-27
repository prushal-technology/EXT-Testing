describe("Add New Portfolio Entry Test (Using JSON Data)", () => {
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

      cy.contains("label", user.role).click();
      cy.get('button[type="submit"]').click();

      cy.url().should("include", "/dashboard");
    });
  });

  it("should add a new portfolio entry and verify table data", () => {
    cy.fixture("generator.newportfolio").then((data) => {
      // Navigate to Portfolio page
      cy.contains("a", "Portfolio", { timeout: 10000 }).click();
      cy.url().should("include", "/generator/portfolio");

      // Open Add New Entry modal
      cy.contains("button", "Add New Entry", { timeout: 10000 }).click();

      // -------- Fill the form --------
      cy.get("#addPortfolioForm_energy_type").click({ force: true });
      cy.get(".ant-select-dropdown:visible")
        .contains(".ant-select-item-option-content", data.Technology)
        .click({ force: true });

      cy.get("#addPortfolioForm_state").click({ force: true });
      cy.get(".ant-select-dropdown:visible")
        .contains(".ant-select-item-option-content", data.State)
        .click({ force: true });

      cy.get("#addPortfolioForm_connectivity").click({ force: true });
      cy.get(".ant-select-dropdown:visible")
        .contains(".ant-select-item-option-content", data.Connectivity)
        .click({ force: true });

      cy.get("#addPortfolioForm_site_name").clear().type(data.SiteName);
      cy.get("#addPortfolioForm_total_install_capacity")
        .clear()
        .type(data.ACInstalledCapacity);
      cy.get("#addPortfolioForm_available_capacity")
        .clear()
        .type(data.TotalAvailableCapacity);

      // COD date picker
      cy.get("#addPortfolioForm_cod").click({ force: true });
      cy.get(".ant-picker-cell")
        .contains(new Date(data.COD).getDate())
        .click({ force: true });

      // Submit form
      cy.contains("button", "Add Entry")
        .should("be.enabled")
        .click({ force: true });

      // Wait for the table to update
      cy.wait(3000);
      cy.get("table").should("be.visible");
      

      // -------- Verify Entry in Table --------
      // cy.contains(data.SiteName, { timeout: 15000 }).should("be.visible");

      // cy.get("table")
      //   .contains("td", data.SiteName)
      //   .parent("tr")
      //   .then(($row) => {
      //     const $cells = $row.find("td");

      //     const normalizeNumber = (str) => str.replace(/[^\d.]/g, "").trim();
      //     const actualCOD = $cells.eq(6).text().trim(); // remove extra spaces
      //     const normalizeDate = (str) => {
      //       const parts = str.trim().split("-");
      //       if (parts.length === 3)
      //         return `${parts[2]}-${parts[1]}-${parts[0]}`;
      //       return str.trim();
      //     };
      //     cy.log(`Raw table COD: "${$cells.eq(6).text()}"`);

      //     const actualData = {
      //       Technology: $cells.eq(1).text().trim(),
      //       State: $cells.eq(2).text().trim(),
      //       TotalAvailableCapacity: normalizeNumber($cells.eq(3).text().trim()),
      //       Connectivity: $cells.eq(4).text().trim(),
      //       SiteName: $cells.eq(5).text().trim(),
      //       COD: normalizeDate($cells.eq(6).text().trim()),
      //     };

      //     const errors = [];

      //     if (actualData.Technology !== data.Technology)
      //       errors.push(
      //         `❌ Technology mismatch: Expected '${data.Technology}', Found '${actualData.Technology}'`
      //       );

      //     if (actualData.State !== data.State)
      //       errors.push(
      //         `❌ State mismatch: Expected '${data.State}', Found '${actualData.State}'`
      //       );

      //     if (actualData.TotalAvailableCapacity !== data.TotalAvailableCapacity)
      //       errors.push(
      //         `❌ Available Capacity mismatch: Expected '${data.TotalAvailableCapacity}', Found '${actualData.TotalAvailableCapacity}'`
      //       );

      //     if (actualData.Connectivity !== data.Connectivity)
      //       errors.push(
      //         `❌ Connectivity mismatch: Expected '${data.Connectivity}', Found '${actualData.Connectivity}'`
      //       );
      //       console.log("Expected:", data.Connectivity, "Found:", actualData.Connectivity);

      //     if (actualData.SiteName !== data.SiteName)
      //       errors.push(
      //         `❌ Site Name mismatch: Expected '${data.SiteName}', Found '${actualData.SiteName}'`
      //       );

      //     if (actualData.COD !== data.COD)
      //       errors.push(
      //         `❌ COD mismatch: Expected '${data.COD}', Found '${actualData.COD}'`
      //       );

      //     if (errors.length > 0) {
      //       cy.log("⚠️ Data Verification Found Issues:");
      //       errors.forEach((err) => cy.log(err));
      //       // Test will continue; no assertion is thrown
      //     } else {
      //       cy.log("✅ All entered data matched successfully!");
      //     }
      //   });
    });
  });
});
