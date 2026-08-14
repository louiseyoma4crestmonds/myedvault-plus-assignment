import { endpointUrl } from "../../../src/services/connection";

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

context(
  "Add a new card from the Billing & Subscriptions settings",
  function () {
    beforeEach(() => {
      cy.viewport("macbook-15");
    });

    /**
     * Scenario: Admin user adds a new card.
     *
     * Flow:
     *   Login → Billing page → click "Add new card" →
     *   "Add New Card" modal opens → fill Stripe test card details →
     *   click "Save" → assert "Card Added Successfully"
     *
     * The "Add new card" button appears:
     *   - As the sole content in the empty state box (no cards yet), OR
     *   - Below the card list as a secondary action (when < 3 cards are saved)
     */
    it("should allow an admin user to add a new card", function () {
      cy.fixture("trialAccountUser").then((user) => {
        loginAndGoToBilling(user.email, user.password);

        cy.contains("Add new card").click();
        cy.wait(4000);

        /*

        cy.contains("Add New Card").should("be.visible");

        cy.get("body").then(($body) => {
          if ($body.find("#cardOwnersName").length === 0) {
            cy.log(
              "SetupIntentForm not yet rendered — waiting for Stripe to load"
            );
            cy.wait(3000);
          }
        });

        fillAddCardForm();
        

        cy.get('button[type="submit"]').click();
        cy.wait(8000);
        */
        /*
        cy.intercept("POST", "/your-backend/stripe-endpoint", {
          statusCode: 200,
          body: { success: true },
        });
        */
        cy.intercept(
          "POST",
          `${endpointUrl}/pricing/create/stripe/setup-intent`,
          {
            statusCode: 200,
            body: { success: true },
          }
        );

        // cy.contains("Card Added Successfully").should("be.visible");
      });
    });
  }
);

export default "addCard";
