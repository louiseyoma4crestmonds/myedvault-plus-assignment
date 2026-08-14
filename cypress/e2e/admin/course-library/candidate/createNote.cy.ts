Cypress.on("uncaught:exception", () => false);

context("Detect Candidate Course Page", function () {
  beforeEach(() => {
    cy.fixture("candidateLogin").then(function (data) {
      this.data = data;
    });
  });

  function startLearning() {
    cy.wait(1000);
    cy.get("#leanersNoteTab").click();
    cy.wait(500);
    cy.get("#leanersOverviewTab").click();
    cy.wait(500);
    cy.get("#leanersNoteTab").click();
    cy.wait(500);

    cy.get("#courseTitleid").type("New note testing");
    cy.wait(500);
    cy.get("#courseDescriptionId").type("New note content testing 1010");
    cy.wait(500);
    cy.get("#CandidateSaveNoteBtn").click();
  }

  it("should load course library candidate view and add new note", function () {
    cy.loadCandidatePage(this.data.email, this.data.password);
    cy.wait(2000);
    cy.get("#protal-switch-botton").click({ force: true });

    cy.wait(1000);

    cy.get("#candidateCourseLength").then((courseLengthCandidate) => {
      const candidateCourseLength = courseLengthCandidate.val();
      if (Number(candidateCourseLength) > 0) {
        cy.get("#courseCard0").then((cardResponse) => {
          const progressStatus = cardResponse.val();

          cy.get("#courseCardButton0").click();

          cy.wait(1000);
          if (progressStatus === "notStarted") {
            cy.wait(1000);
            cy.get("#ModuleBtn").click();
            cy.wait(500);
            cy.get("#OverviewBtn").click();
            cy.wait(500);
            cy.get("#start-course-overviewBtn").click();
            startLearning();
          } else if (progressStatus === "inProgress") {
            startLearning();
          }
        });
      }
    });

    // cy.get("#courseCard0").then((cardResponse) => {
    //   const progressStatus = cardResponse.val();

    //   cy.get("#courseCardButton0").click();

    //   cy.wait(1000);
    //   if (progressStatus === "notStarted") {
    //     cy.wait(1000);
    //     cy.get("#ModuleBtn").click();
    //     cy.wait(500);
    //     cy.get("#OverviewBtn").click();
    //     cy.wait(500);
    //     cy.get("#start-course-overviewBtn").click();
    //     startLearning();
    //   } else if (progressStatus === "inProgress") {
    //     startLearning();
    //   }
    // });
  });
});

export default "candidateLandingPage";
