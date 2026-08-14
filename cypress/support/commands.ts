/// <reference types="cypress" />
import { login2 } from "./login.commands";
import "cypress-file-upload";

declare global {
  namespace Cypress {
    interface Chainable {
      loginTrial(email: string, password: string): Chainable<Element>;
      login(email: string, password: string): Chainable<Element>;
      loadDashboard(email: string, password: string): Chainable<Element>;
      loadAdminPage(email: string, password: string): Chainable<Element>;
      loadCandidatePage(email: string, password: string): Chainable<Element>;
      loadSignInPage(): Chainable<Element>;
      loadAdminSiginPage(): Chainable<Element>;
      iframeCustom(): Chainable<Element>;
      checkElementExists(selector: any): Chainable<Element>;
    }
  }
}

Cypress.Commands.add("loadAdminPage", (email, password) => {
  cy.login(email, password);
  cy.viewport("macbook-15");
  cy.wait(10000);
  cy.url().then(($url) => {
    if ($url.includes("/admin-portal/course-library/all-courses")) {
      cy.log("Admin landing page loaded");
    } else {
      cy.log("Admin Landing page was not successful");
    }
  });
});

Cypress.Commands.add("loadCandidatePage", (email, password) => {
  cy.login(email, password);
  cy.viewport("macbook-15");
  cy.wait(5000);
});

Cypress.Commands.add("loadSignInPage", () => {
  cy.visit("/admin-portal/onboarding/sign-in");
  cy.wait(4000);
});

Cypress.Commands.add("loadAdminSiginPage", () => {
  cy.visit("/admin-portal/onboarding/sign-in");
  cy.wait(4000);
});

Cypress.Commands.add("login", (email, password) => {
  cy.loadSignInPage();
  cy.wait(3000);
  cy.get("#email").type(email);
  cy.get("#password").type(password);
  cy.get("#sign-up-trial-account").click();

  // cy.get("#signInButton").click();
});

Cypress.Commands.add("loginTrial", (email, password) => {
  cy.loadAdminSiginPage();
  cy.wait(1500);
  cy.get("#email").type(email);
  cy.get("#password").type(password);
  // cy.get("#emailValue").type(email);
  // cy.get("#passwordValue").type(password);
  cy.get("#sign-up-trial-account").click();
});

Cypress.Commands.add("loadDashboard", (email, password) => {
  cy.login(email, password);
  cy.viewport("macbook-15");
  cy.wait(5000);
  cy.visit("/dashboard");
  cy.url().then(($url) => {
    if ($url.includes("dashboard")) {
      cy.log("Dashboard loaded");
    } else {
      cy.log("Loggin not successful");
    }
  });
});

Cypress.Commands.add("login2", login2);

Cypress.Commands.add(
  "iframeCustom" as any,
  { prevSubject: "element" },
  ($iframe) =>
    new Cypress.Promise((resolve) =>
      $iframe.ready(function () {
        resolve($iframe.contents().find("body"));
      })
    )
);

Cypress.Commands.add("checkElementExists" as any, (selector: any) =>
  cy.get(selector).should("exist").then(cy.wrap)
);
