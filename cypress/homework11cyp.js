describe("Account Tests", () => {

  it("Edit account details", () => {

    // Login
    cy.login("mariammasurashvili66@gmail.com", "mari1234567890");

    // Edit account
    cy.contains("Edit account details").click();
    cy.get("#AccountFrm_firstname").clear().type("Mariami");
    cy.get("#AccountFrm_lastname").clear().type("Test");

    cy.get('button[title="Continue"]').click();

    // Assertion
    cy.contains("successfully updated").should("be.visible");
  });

});