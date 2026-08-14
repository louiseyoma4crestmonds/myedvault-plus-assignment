Cypress.on("uncaught:exception", () => false);

context("Edit a Module from admin view", function () {
  beforeEach(() => {
    cy.fixture("user").then(function (data) {
      this.data = data;
    });
  });

  function CreateModuleOnlyQuiz() {
    cy.get("#input4toggleSwitchForQuiz").then(($response) => {
      const toggleState = $response.val();

      if (toggleState === "false") {
        cy.get("#toggleSwitchForQuiz").click();
      }
    });
    cy.wait(1000);

    cy.get("#quizDuration2minuteValue").click().clear().type("20");
    cy.wait(1000);
    cy.get("#quiz-passmark4test").click().clear().type("80");
    cy.wait(1000);

    cy.get("#Add-new-QuestionButton").click();
    cy.wait(1000);
    cy.get("#question").click().type("What are Scrum Ceremonies?");
    cy.wait(1000);
    cy.get("#option1").click().type("This is option 1");
    cy.wait(1000);
    cy.get("#option2").click().type("This is option 2");
    cy.wait(1000);
    cy.get("#option3").click().type("This is option 3");
    cy.wait(1000);
    cy.get("#option4").click().type("This is option 4");
    cy.wait(1000);

    cy.get("#anwser2").click();
    cy.wait(1000);
    cy.get("#Save-questions").click();
    cy.wait(1000);
  }

  function editModule() {
    cy.wait(2000);
    cy.get("#taskTitleInputField")
      .click()
      .clear()
      .type("Module Title1 for editing");
    cy.wait(500);
    cy.get("#taskDurationminuteValue").click().clear().type("20");
    cy.wait(500);
    cy.get("#switch-to-content").click();
    cy.wait(500);
    cy.get("input[type=file]")
      .first()
      .selectFile("./cypress/e2e/videofile/course-manager-upload.mp4", {
        force: true,
      });
    cy.wait(500);
    CreateModuleOnlyQuiz();
    cy.wait(500);
    cy.get("#save-changes-button").click();
  }

  function CreateQuiz() {
    cy.wait(2000);
    cy.get("#toggleSwitchForQuiz").click();
    cy.wait(1000);
    cy.get("#quizDuration1minuteValue").click().clear().type("20");
    cy.wait(1000);
    cy.get("#quiz-passmark4test").click().type("80");
    cy.wait(1000);
    cy.get("#add-question4quiz").click();
    cy.wait(1000);
    cy.get("#question").click().type("What are Scrum Ceremonies?");
    cy.wait(1000);
    cy.get("#option1").click().type("This is option 1");
    cy.wait(1000);
    cy.get("#option2").click().type("This is option 2");
    cy.wait(1000);
    cy.get("#option3").click().type("This is option 3");
    cy.wait(1000);
    cy.get("#option4").click().type("This is option 4");
    cy.wait(1000);

    cy.get("#anwser2").click();
    cy.wait(1000);
    cy.get("#Save-questions").click();
    cy.wait(1000);
    cy.get("#saveTaskButton4Module").click();
    cy.wait(1000);
    cy.get("#coursehourminuteValue").click().clear().type("40");
    cy.get("#SaveCourseButtonId").click();

    //
    cy.wait(3000);
    cy.get("#ModuleSavedSuccessflly").should("be.visible");
    cy.log("Module has been created successfully...");
  }

  function createNewModule() {
    cy.wait(2000);
    cy.log("inside createNewModule....");
    cy.get("#taskTitleInputField")
      .click()
      .clear()
      .type("Module only from edit");
    cy.wait(2000);
    cy.get("#taskDurationminuteValue").click().clear().type("20");
    cy.wait(2000);
    cy.get("#saveTaskButton4Module").click();

    cy.wait(3000);
    cy.get("input[type=file]")
      .first()
      .selectFile("./cypress/e2e/videofile/course-manager-upload.mp4", {
        force: true,
      });
    cy.wait(3000);
    CreateQuiz();
  }

  function getModuleOnly(indexd: number) {
    cy.get(`#module-type${indexd + 1}`).then(($response2) => {
      const moduleType = $response2.text();
      cy.log("???????", moduleType);
      if (moduleType === "MO") {
        cy.get(`#moreOptions4Edit1${indexd + 1}`).click();
        cy.wait(1000);
        cy.get(`#viewCourseFromCard${indexd + 1}`).click();
        cy.wait(1000);
      } else {
        cy.get(`#moreOptions4Edit${indexd + 1}`).click();
        cy.wait(1000);
        cy.get(`#viewCourseFromCard${indexd + 1}`).click();
        cy.wait(1000);

        cy.get("#hiddenTaskLength").then(($taskLength) => {
          const taskLenghtVal = $taskLength.val();

          if (Number(taskLenghtVal) > 0) {
            cy.get(`#module-type${indexd}`).then(($moduleResponse2) => {
              const moduleTypeInner = $moduleResponse2.text();

              if (moduleTypeInner === "MO") {
                cy.get(`#editTask-test${indexd + 1}`).click();
                cy.wait(1000);

                editModule();
              }
            });
          } else {
            cy.get("#addNewModule4rmCourse").click();

            cy.get("#moduleOnlyPrefferenceSelect").click();
            cy.get("#continue-with-preference").click();

            createNewModule();
          }
        });
      }
    });
  }

  it("should load course manager admin view and delete an existing module", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.wait(1000);

    cy.get("#noCourseCreatedModal").then(($response) => {
      const val = $response.val();
      if (val === "0") {
        cy.log("No course has been created yet...");
      } else {
        getModuleOnly(0);
      }
    });
  });
});

export default "adminLandingPage";
