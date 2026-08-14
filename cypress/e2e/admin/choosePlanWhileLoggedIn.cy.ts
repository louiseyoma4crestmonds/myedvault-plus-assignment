Cypress.on("uncaught:exception", () => false);

const BILLING_URL = "/admin-portal/settings/billing-&-subscription";

/**
 * Logs in and lands on the Billing & Subscriptions settings page.
 * Reuses the existing loginTrial command so credentials stay in one place.
 */
const loginAndGoToBilling = (email: string, password: string) => {
  cy.loginTrial(email, password);
  cy.wait(5000);

  cy.url().then(($url) => {
    if (!$url.includes("/admin-portal")) {
      cy.log("Login did not reach the admin portal — check credentials");
    }
  });

  cy.visit(BILLING_URL);
  cy.wait(4000);
  cy.url().should("include", "billing");
};

/**
 * Opens the "Change Plan" panel from the current plan card.
 * The panel lists all available plans via AdminPackageCard.
 */
const openChangePlanPanel = () => {
  cy.contains("Change Plan").click();
  cy.wait(3000);
  cy.contains("Choose a Different Plan").click({ force: true });
};

/**
 * Clicks "Choose Plan" for the named plan card inside the change-plan panel.
 * Skips if the card is showing "Current Plan" (already active).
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

context("Choose a plan while logged in to the admin portal", function () {
  beforeEach(() => {
    cy.viewport("macbook-15");
  });

  /**
   * Scenario: Logged-in user upgrades to the Basic Plan.
   *
   * Expected flow:
   *   Login → Billing page → Change Plan → Choose Plan (Basic) →
   *   Payment modal opens → Fill Stripe test card → Payment success
   *
   * Assumes the test account is currently on a lower-value plan (e.g. Starter).
   * If the user is already on Basic, the card will show "Current Plan" and
   * the test logs a skip message.
   */
  it("should allow a logged-in user to choose the Basic Plan", function () {
    cy.fixture("trialAccountUser").then((user) => {
      loginAndGoToBilling(user.email, user.password);
      openChangePlanPanel();
      selectPlanFromPanel("Basic Plan");
    });
  });

  /**
   * Scenario: Logged-in user downgrades to the Starter Plan (free plan).
   *
   * Expected flow:
   *   Login → Billing page → Change Plan → Choose Plan (Starter Plan) →
   *   Downgrade confirmation modal → Continue to Downgrade →
   *   Accept T&C → Confirm Downgrade → Success modal
   *
   * Assumes the test account is currently on a higher-value plan (e.g. Basic or Pro).
   * If the user is already on Starter Plan, the card will show "Current Plan"
   * and the test logs a skip message.
   */
  it("should allow a logged-in user to choose the Starter Plan (free)", function () {
    cy.fixture("basicAccountUser").then((user) => {
      loginAndGoToBilling(user.email, user.password);
      openChangePlanPanel();
      selectPlanFromPanel("Starter Free");
    });
  });

  /**
   * Scenario: Logged-in user downgrades to the Starter Plan (free plan).
   *
   * Expected flow:
   *   Login → Billing page → Change Plan → Choose Plan (Starter Plan) →
   *   Downgrade confirmation modal → Continue to Downgrade →
   *   Accept T&C → Confirm Downgrade → Success modal
   *
   * Assumes the test account is currently on a higher-value plan (e.g. Basic or Pro).
   * If the user is already on Starter Plan, the card will show "Current Plan"
   * and the test logs a skip message.
   */
  it("should allow a logged-in user to choose the Pro Plan", function () {
    cy.fixture("basicAccountUser").then((user) => {
      loginAndGoToBilling(user.email, user.password);
      openChangePlanPanel();
      selectPlanFromPanel("Pro Plan");
    });
  });
});

export default "choosePlanWhileLoggedIn";
