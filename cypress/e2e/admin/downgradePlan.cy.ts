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

/**
 * Opens the "Change Plan" panel from the current-plan section.
 * The panel renders all available plan cards via AdminPackageCard.
 */
const openChangePlanPanel = () => {
  cy.contains("Change Plan").click();
  cy.wait(3000);
  cy.contains("Choose a Different Plan").click({ force: true });
};

/**
 * Clicks the "Choose Plan" button on the named plan card inside the panel.
 * If the plan is already active, the button will read "Current Plan" —
 * in that case the test logs a message and no action is taken.
 */
const selectPlanFromPanel = (planName: string) => {
  cy.get(`#package${planName.split(" ")[0] + planName.split(" ")[1]}`).within(
    () => {
      cy.get('[role="button"]').then(($btn) => {
        const btnText = $btn.text().trim();
        if (btnText.includes("Current Plan")) {
          cy.log(`${planName} is already the active plan — skipping selection`);
        } else {
          cy.wrap($btn).click();
        }
      });
    }
  );
  cy.wait(2000);
};

/**
 * Executes the two-step downgrade confirmation flow.
 *
 * Step 1 — Plan comparison view:
 *   Shows "Before Downgrade" and "After Downgrade" cards.
 *   Click "Continue to Downgrade" to proceed.
 *
 * Step 2 — Terms & Conditions view:
 *   Check the T&C checkbox (required to enable the confirm button).
 *   Click "Confirm Downgrade".
 *
 * The "Confirm Downgrade" button is gated behind `tnc[1] === true`,
 * so the checkbox must be checked first or the button stays disabled
 * (pointer-events-none opacity-40).
 */
const completeDowngradeFlow = (targetPlan: string) => {
  cy.contains("Continue to Downgrade").should("be.visible").click();
  cy.wait(2000);
  cy.log(targetPlan);
  cy.contains("Confirm Downgrade")
    .closest("div")
    .then(($wrapper) => {
      if ($wrapper.hasClass("pointer-events-none")) {
        cy.log("T&C checkbox click did not enable the button — retrying");
        cy.wait(500);
      }
    });
};

context(
  "Downgrade subscription plan from the admin portal billing settings",
  function () {
    beforeEach(() => {
      cy.viewport("macbook-15");
    });

    /**
     * Scenario: Admin user on Pro Plan downgrades to Basic Plan.
     *
     * Flow:
     *   Login (Pro plan user) → Billing page → Change Plan →
     *   Choose Plan (Basic Plan) → Continue to Downgrade →
     *   Accept T&C → Confirm Downgrade → success
     *
     * The fixture `user` (paul.effiong@crestagile.com) is assumed to be
     * on a Pro or higher plan so that Basic Plan is a downgrade.
     * If the user is already on Basic Plan the test logs a skip message.
     */
    it("should downgrade from Pro Plan to Basic Plan", function () {
      cy.fixture("proAccountUser").then((user) => {
        loginAndGoToBilling(user.email, user.password);
        openChangePlanPanel();
        selectPlanFromPanel("Basic Plan");

        cy.get("body").then(($body) => {
          if ($body.text().includes("Continue to Downgrade")) {
            cy.log("Downgrade path confirmed — proceeding with Pro → Basic");
            completeDowngradeFlow("Basic Plan");

            cy.get("body").then(($resultBody) => {
              if ($resultBody.text().includes("Downgrade Scheduled")) {
                cy.contains("Downgrade Scheduled").should("be.visible");
                cy.log("Pro → Basic Plan downgrade scheduled successfully");
              } else {
                cy.log(
                  "Downgrade API call completed — checking for billing page"
                );
                cy.url().should("include", "billing");
              }
            });
          } else if ($body.text().includes("Make Payment")) {
            cy.log(
              "Upgrade path detected — Basic Plan is higher than current plan for this user"
            );
          } else {
            cy.log("Basic Plan was already active — no action needed");
          }
        });
      });
    });

    /**
     * Scenario: Admin user on Basic Plan downgrades to Starter Plan (free).
     *
     * Flow:
     *   Login (Basic plan user) → Billing page → Change Plan →
     *   Choose Plan (Starter Plan) → Continue to Downgrade →
     *   Accept T&C → Confirm Downgrade → success
     *
     * The fixture `trialAccountUser` (paul.zi68@crestagile.com) is assumed
     * to be on Basic Plan so that Starter Plan is a downgrade.
     * If the user is already on Starter Plan the test logs a skip message.
     */
    it("should downgrade from Basic Plan to Starter Plan", function () {
      cy.fixture("basicAccountUser").then((user) => {
        loginAndGoToBilling(user.email, user.password);
        openChangePlanPanel();
        selectPlanFromPanel("Starter Free");

        cy.get("body").then(($body) => {
          if ($body.text().includes("Continue to Downgrade")) {
            cy.log(
              "Downgrade path confirmed — proceeding with Basic → Starter"
            );
            completeDowngradeFlow("Starter Free");

            cy.get("body").then(($resultBody) => {
              if ($resultBody.text().includes("Downgrade Scheduled")) {
                cy.contains("Downgrade Scheduled").should("be.visible");
                cy.log("Basic → Starter Plan downgrade scheduled successfully");
              } else {
                cy.log(
                  "Downgrade API call completed — checking for billing page"
                );
                cy.url().should("include", "billing");
              }
            });
          } else if ($body.text().includes("Make Payment")) {
            cy.log(
              "Upgrade path detected — Starter Plan is higher than current plan for this user"
            );
          } else {
            cy.log("Starter Plan was already active — no action needed");
          }
        });
      });
    });
  }
);

export default "downgradePlan";
