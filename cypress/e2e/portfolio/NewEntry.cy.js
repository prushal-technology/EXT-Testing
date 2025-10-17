describe("Add New Portfolio Entry Test (Using JSON Data)", () => {
  beforeEach(() => {
    // Ignore app exceptions to avoid test breaks
    Cypress.on("uncaught:exception", () => false);

    // Visit and login using fixture data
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

  it("should fill modal fields using JSON fixture data and verify added entry", () => {
    cy.fixture("generator.newportfolio").then((data) => {
      // Navigate to Portfolio page
      cy.contains("a", "Portfolio", { timeout: 10000 }).click();
      cy.url().should("include", "/generator/portfolio");

      // Open "Add New Entry" modal
      cy.contains("button", "Add New Entry", { timeout: 10000 }).click();

      // -------- Fill Form Using Fixture Data --------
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

      // Handle COD Date Picker
      cy.get("#addPortfolioForm_cod").click({ force: true });
      cy.get(".ant-picker-cell")
        .contains(new Date(data.COD).getDate())
        .click({ force: true });

      // Submit the form
      cy.contains("button", "Add Entry")
        .should("be.enabled")
        .click({ force: true });

      // -------- Verify Entry Added in Portfolio Table --------
      cy.contains(data.SiteName, { timeout: 15000 }).should("be.visible");

      // Get the newly added row
      cy.get("table")
        .contains("td", data.SiteName)
        .parent("tr")
        .within(() => {
          // Collect visible text data
          cy.get("td").then(($cells) => {
            const actualData = {
  ACInstalledCapacity: $cells.eq(1).text().trim(),
  Connectivity: $cells.eq(2).text().trim(),
  TotalAvailableCapacity: $cells.eq(3).text().trim(),
  SiteName: $cells.eq(4).text().trim(),
  COD: $cells.eq(5).text().trim(),
  // Optional:
  // Technology: $cells.eq(6).text().trim(),
  // State: $cells.eq(7).text().trim(),
};


            // -------- Validate Each Field --------
            const errors = [];

            if (actualData.Technology !== data.Technology)
              errors.push(`❌ Technology mismatch: Expected '${data.Technology}', Found '${actualData.Technology}'`);

            if (actualData.State !== data.State)
              errors.push(`❌ State mismatch: Expected '${data.State}', Found '${actualData.State}'`);

            if (actualData.Connectivity !== data.Connectivity)
              errors.push(`❌ Connectivity mismatch: Expected '${data.Connectivity}', Found '${actualData.Connectivity}'`);

            if (actualData.SiteName !== data.SiteName)
              errors.push(`❌ Site Name mismatch: Expected '${data.SiteName}', Found '${actualData.SiteName}'`);

            if (actualData.ACInstalledCapacity !== data.ACInstalledCapacity)
              errors.push(`❌ Installed Capacity mismatch: Expected '${data.ACInstalledCapacity}', Found '${actualData.ACInstalledCapacity}'`);

            if (actualData.TotalAvailableCapacity !== data.TotalAvailableCapacity)
              errors.push(`❌ Available Capacity mismatch: Expected '${data.TotalAvailableCapacity}', Found '${actualData.TotalAvailableCapacity}'`);

            // Optional COD validation (format may differ)
            if (!actualData.COD.includes(new Date(data.COD).getFullYear().toString()))
              errors.push(`❌ COD mismatch: Expected date containing '${data.COD}', Found '${actualData.COD}'`);

            // Log all mismatches or pass test
            if (errors.length > 0) {
              cy.log("⚠️ Data Verification Failed:");
              errors.forEach((err) => cy.log(err));
              throw new Error(errors.join("\n"));
            } else {
              cy.log("✅ All entered data matched successfully!");
            }
          });
        });
    });
  });
});
