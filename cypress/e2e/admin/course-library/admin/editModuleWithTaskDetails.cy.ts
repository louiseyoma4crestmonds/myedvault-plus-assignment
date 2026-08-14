Cypress.on("uncaught:exception", () => false);

context("Edit a Module from admin view", function () {
  beforeEach(() => {
    cy.fixture("user").then(function (data) {
      this.data = data;
    });
  });

  function CreateQuiz() {
    cy.get("#input4toggleSwitchForQuiz0").then(($response) => {
      const toggleState = $response.val();

      if (toggleState === "false") {
        cy.get("#toggleSwitchForQuiz0").click();
        cy.wait(1000);
      }
    });

    cy.get("#quizDurationModule10minuteValue").click().clear().type("20mins");
    cy.wait(1000);
    cy.get("#quiz-passmark4test0").click().clear().type("80");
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
    cy.wait(1000);

    cy.get("#arrow-button0").click();
    cy.wait(1000);
    cy.get("#taskTitleValue0").click().clear().type("Task title for editing");
    cy.wait(1000);
    cy.get("#contentDurationModule10minuteValue").click().clear().type("20");
    cy.wait(1000);

    cy.get("input[type=file]")
      .first()
      .selectFile("./cypress/e2e/videofile/course-manager-upload.mp4", {
        force: true,
      });
    cy.wait(500);
    CreateQuiz();
    cy.wait(500);
    cy.get("#save-changes-task0").click();
  }

  function getModuleWithTask(indexd: number) {
    //  cy.get(`#moreOptions4Edit${indexd + 1}`).click();
    //   cy.wait(1000);
    //   cy.get(`#viewCourseFromCard${indexd + 1}`).click();
    //   cy.wait(1000);

    cy.get("#hiddenTaskLength").then(($taskLength) => {
      const taskLenghtVal = $taskLength.val();

      if (Number(taskLenghtVal) > 0) {
        cy.get(`#module-type${indexd}`).then(($response2) => {
          const moduleType = $response2.text();
          if (moduleType === "MT") {
            cy.get(`#editTask-test${indexd + 1}`).click();
            //  cy.get(`#editTask-test${indexd + 1}`).click();
            cy.wait(1000);

            editModule();
          } else {
            getModuleWithTask(indexd);
            // getModuleWithTask(indexd + 1);
          }
        });
      } else {
        cy.get("#addNewModule4rmCourse").click();

        cy.get("#moduleWithTaskPrefferenceSelect").click();
        cy.get("#continue-with-preference").click();

        editModule();
      }
    });

    // cy.get(`#module-type${indexd}`).then(($response2) => {
    //   const moduleType2 = $response2.text();

    //   if (moduleType2 === "MT") {
    //     cy.get(`#editTask-test${indexd + 1}`).click();
    //     cy.wait(2000);

    //     cy.get("#taskTitleInputField").click().clear().type("Module Title1");
    //     cy.wait(2000);
    //     cy.get("#taskPositionInputField").click().clear().type("2");
    //     cy.wait(2000);
    //     cy.get("#taskDurationInputField").click().clear().type("20mins");
    //     cy.wait(2000);
    //     cy.get("#switch-to-content").click();
    //     cy.wait(2000);

    //     cy.get("#arrow-button0").click();
    //     cy.wait(1000);
    //     cy.get("#taskTitleValue0").click().clear().type("Task title");
    //     cy.wait(1000);
    //     cy.get("#taskPositionValue0").click().clear().type("1");
    //     cy.wait(1000);
    //     cy.get("#taskDurationValue0").click().clear().type("20mins");
    //     cy.wait(1000);

    //     cy.get(`#task-file-upload0`).selectFile(
    //       "./cypress/e2e/videofile/course-manager-upload.mp4",
    //       { force: true }
    //     );
    //     cy.wait(3000);
    //     CreateQuiz();
    //     cy.wait(2000);
    //     cy.get("#save-changes-task0").click();
    //   } else {
    //     getModuleWithTask(indexd + 1);
    //   }
    // });
  }

  it("should load course manager admin view and delete an existing module", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.wait(1000);

    cy.get("#noCourseCreatedModal").then(($response) => {
      const val = $response.val();
      if (val === "0") {
        cy.log("No course has been created yet...");
      } else {
        cy.get(`#moreOptions4Edit1`).click();
        cy.wait(1000);
        cy.get(`#viewCourseFromCard1`).click();
        cy.wait(1000);

        cy.get("#hiddenTaskLength").then(async ($moduleLenghtResponse) => {
          const moduleLength = $moduleLenghtResponse.val();
          if (Number(moduleLength) > 0) {
            //     cy.get(`#moreOptions4Edit${indexd + 1}`).click();
            // cy.wait(1000);
            // cy.get(`#viewCourseFromCard${indexd + 1}`).click();
            // cy.wait(1000);

            getModuleWithTask(0);
          }
        });
      }
    });
  });
});

export default "adminLandingPage";
