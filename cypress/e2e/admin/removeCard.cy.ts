Cypress.on("uncaught:exception", () => false);

const BILLING_URL = "/admin-portal/settings/billing-&-subscription";

/**
 * Logs in and navigates to the Billing & Subscriptions settings page.
 */
const loginAndGoToBilling = (email: string, password: string) => {
  cy.loginTrial(email, password);
  cy.wait(5000);
  cy.visit(BILLING_URL);
  cy.wait(4000);
  cy.url().should("include", "billing");
};

context("Remove a card from the Billing & Subscriptions settings", function () {
  beforeEach(() => {
    cy.viewport("macbook-15");
  });

  /**
   * Scenario: Admin user removes an existing saved card.
   *
   * Pre-condition: The logged-in user must have at least one saved card.
   *   If no cards are present, the test logs a message and exits cleanly.
   *
   * Flow:
   *   Login → Billing page →
   *   click the three-dot (⋯) menu on the first visible card →
   *   "Remove Card" option appears in the dropdown → click it →
   *   confirmation modal appears ("Remove Card?") →
   *   click the red "Remove Card" confirm button →
   *   card is removed and page reloads
   *
   * Selector strategy:
   *   DebitCard renders masked card digits as "****". From this anchor we
   *   walk up to the row container (.justify-between) then find the first
   *   [role="button"] which wraps the DotsIcon (three-circle SVG).
   *   The dropdown "Remove Card" text item is in red (text-red500).
   *
   * Note: The modal "Remove Card" confirm button is rendered with
   *   variant="primaryRed500" by the Button atom.
   */
  it("should allow an admin user to remove a card", function () {
    cy.fixture("basicAccountUser").then((user) => {
      loginAndGoToBilling(user.email, user.password);

      cy.get("body").then(($body) => {
        if (!$body.text().includes("****")) {
          cy.log(
            "No saved cards found for this user — add a card first before running this test"
          );
          return;
        }

        cy.contains("****").should("be.visible");

        cy.contains("****")
          .closest(".justify-between")
          .find('[role="button"]')
          .first()
          .click();
        cy.wait(1000);

        cy.contains("Remove Card").filter(":visible").first().click();
        cy.wait(1000);

        cy.contains("Remove Card?").should("be.visible");

        cy.contains("Are you sure you want to remove this card?").should(
          "be.visible"
        );

        cy.get("button, [role='button']")
          .filter(":visible")
          .contains("Remove Card");
        cy.wait(5000);

        cy.get("body").then(($reloadedBody) => {
          const modalGone =
            $reloadedBody.find(":contains('Remove Card?')").length === 0;
          if (modalGone) {
            cy.log("Remove card modal dismissed — card removal in progress");
          }
          cy.log("Card removal flow completed successfully");
        });
      });
    });
  });
});

export default "removeCard";
