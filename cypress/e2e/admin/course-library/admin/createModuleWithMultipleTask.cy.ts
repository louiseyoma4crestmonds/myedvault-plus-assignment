Cypress.on("uncaught:exception", () => false);

context("Create a Module with Multiple Task from admin view", function () {
  beforeEach(() => {
    cy.fixture("user").then(function (data) {
      this.data = data;
    });
  });

  const numberOfTask = 2;
  function CreateQuiz() {
    cy.wait(2000);
    cy.get("#toggleSwitchForQuiz").click();
    cy.wait(1000);
    cy.get("#quizDuration1minuteValue").click().clear().type("40");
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
    cy.wait(2000);
  }

  function TestModulePosition() {
    for (let i = 0; i <= numberOfTask; i += 1) {
      cy.get("#taskTitleValue")
        .click()
        .clear()
        .type(`task ${i + 1}`);
      cy.get(`#contentDurationMain${i + 1}minuteValue`)
        .click()
        .clear()
        .type("20");
      cy.get("input[type=file]")
        .first()
        .selectFile("./cypress/e2e/videofile/course-manager-upload.mp4", {
          force: true,
        });
      cy.wait(1000);
      CreateQuiz();
      if (i < numberOfTask) {
        cy.get("#AddAnotherTask4Module").click();
        cy.wait(1000);
      } else if (i >= numberOfTask) {
        cy.wait(1000);
        cy.get("#saveTaskButton4Module").click();
        cy.wait(1000);
        cy.get("#coursehourminuteValue").click().clear().type("40");
        cy.get("#SaveCourseButtonId").click();

        //
        // cy.wait(5000);
        // cy.get("#ModuleSavedSuccessflly").should("be.visible");
        // cy.log("Module has been created successfully...");
      }
    }
  }

  function createNewModule() {
    cy.get("#module-only-position").then(($response) => {
      const val = $response.val();
      const moduleTitle = `Module with task Title${val}`;
      cy.wait(2000);
      cy.log("inside createNewModule....");
      cy.get("#taskTitleInputField").click().clear().type(moduleTitle);
      cy.wait(2000);
      cy.get("#taskDurationminuteValue").click().clear().type("20");
      cy.wait(2000);
      cy.get("#saveTaskButton4Module").click();
      cy.wait(3000);

      TestModulePosition();
    });
  }

  it("should load course manager admin view and create a new module", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.get("#courseLengthCheck").then(($response) => {
      const val = $response.val();
      if (val === "0") {
        cy.log("No course has been created yet...", val);

        cy.get("#add-new-courseMain").click();
        cy.wait(3000);
        cy.get("#courseTitleid").click().clear().type("New Course 1");
        cy.get("#group-frame-select").click();
        cy.wait(500);
        cy.get("#group-list0").click();
        cy.get("#courseTitleid").click();
        cy.wait(500);
        cy.get("input[type=file]")
          .first()
          .selectFile("./cypress/e2e/docfile/digitslicelogo.png", {
            force: true,
          });

        cy.wait(500);
        cy.get("#cropImageBtn").click();
        cy.wait(500);
        cy.get("#courseDescriptionId").type("Course 1 descripttuhon");
        cy.get("#SaveCourseAndAddModuleButtonId").click();
        cy.wait(3000);

        cy.get("#moduleWithTaskPrefferenceSelect").click();
        cy.get("#continue-with-preference").click();

        createNewModule();
      } else {
        cy.get("#checking-course-length").then(($courseLength) => {
          const courseLenghtVal = $courseLength.val();

          if (Number(courseLenghtVal) > 0) {
            cy.get("#moreOptions4Edit1").click();
            cy.wait(2000);
            cy.get("#deleteCourseFromCard1").click();
            cy.wait(1000);
            cy.get("#deleteActionButton").click();

            cy.wait(2000);

            if (Number(courseLenghtVal) === 1) {
              cy.get("#add-new-courseMain").click();
            } else {
              cy.get("createCourseButtonListPage").click();
            }

            cy.wait(3000);
            cy.get("#courseTitleid").click().clear().type("New Course 1");
            cy.get("#group-frame-select").click();
            cy.wait(500);
            cy.get("#group-list0").click();
            cy.get("#courseTitleid").click();
            cy.wait(500);
            cy.get("input[type=file]")
              .first()
              .selectFile("./cypress/e2e/docfile/digitslicelogo.png", {
                force: true,
              });
            cy.wait(500);
            cy.get("#cropImageBtn").click();
            cy.wait(500);
            cy.get("#courseDescriptionId").type("Course 1 description");
            cy.get("#SaveCourseAndAddModuleButtonId").click();
            cy.wait(2000);

            cy.get("#moduleWithTaskPrefferenceSelect").click();
            cy.get("#continue-with-preference").click();

            createNewModule();
          } else {
            cy.wait(2000);

            cy.get("#add-new-courseMain").click();

            cy.wait(3000);
            cy.get("#courseTitleid").click().clear().type("New Course 1");
            cy.get("#courseDescriptionId").type("Course 1 description");
            cy.get("#SaveCourseAndAddModuleButtonId").click();
            cy.wait(3000);

            cy.get("#moduleWithTaskPrefferenceSelect").click();
            cy.get("#continue-with-preference").click();

            createNewModule();
          }
        });
      }
    });
  });
});

export default "adminLandingPage";
