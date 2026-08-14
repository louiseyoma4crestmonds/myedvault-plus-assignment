Cypress.on("uncaught:exception", () => false);

context("Detect Candidate Course Page", function () {
  beforeEach(() => {
    cy.fixture("candidateLogin").then(function (data) {
      this.data = data;
    });
  });

  function takeQuiz() {
    cy.visit(
      "/candidate/course-library/my-courses/learners-page/quiz/quiz-intro"
    );
    cy.wait(1000);
    cy.get("#startQuizBtn").click();
    cy.wait(1000);

    cy.get("#numQuiz").then((valText) => {
      const numberOfQuestion: number = Number(valText.val()) || 0;
      for (let i = 0; i < numberOfQuestion; i += 1) {
        cy.get("#booleanFalse2").click();
        cy.get("#submitQuetionbtn").click();
        cy.wait(500);
      }
      cy.wait(500);
      cy.get("#ReadyToSubmitBtn").click();
    });
  }

  function startLearning() {
    cy.wait(1000);
    cy.get("#leanersNoteTab").click();
    cy.wait(500);
    cy.get("#leanersOverviewTab").click();
    cy.wait(500);
    cy.get("#leanersNoteTab").click();
    cy.wait(500);
    cy.get("#watchVideoBtn").click();
    cy.wait(500);

    cy.get("#videoHasQuizVal").then((hasVideo) => {
      const moduleHasQuiz = hasVideo.val();
      if (moduleHasQuiz === "true") {
        takeQuiz();
      } else {
        cy.get("#contentTypeCheck").then((contentResponse) => {
          const contentType = contentResponse.val();

          if (contentType === "video") {
            cy.get("#videoStartQuiz").click();
          } else {
            cy.get("#learningSubmitBtn").click();
          }
        });
      }
    });
  }

  it("should load course library candidate view and take a quiz", function () {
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
          // else if (progressStatus === "completed") {

          // }
        });
      }
    });
  });
});

export default "candidateLandingPage";
