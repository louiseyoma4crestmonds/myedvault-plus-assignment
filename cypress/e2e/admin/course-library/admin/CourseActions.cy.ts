Cypress.on("uncaught:exception", () => false);

context("Create a Course from admin view", function () {
  beforeEach(() => {
    cy.fixture("user").then(function (data) {
      this.data = data;
    });
  });

  function repeatCreateNewCourse(courseTitle: string) {
    cy.wait(3000);
    cy.get("#courseTitleid").click().clear().type(courseTitle);
    cy.get("#group-frame-select").click();
    cy.wait(500);
    cy.get("#group-list1").click();
    cy.get("#courseTitleid").click();
    cy.wait(500);
    cy.get("input[type=file]")
      .first()
      .selectFile("./cypress/e2e/docfile/digitslicelogo.png", {
        force: true,
      });

    // cy.wait(500)
    // cy.get("#cropImageBtn").click();
    // cy.wait(500)
    cy.get("#courseDescriptionId").type("Course 1 descripttuhon");
    cy.get("#SaveCourseAndAddModuleButtonId").click();

    cy.get("#titleErrorValue").then(($response) => {
      const val = $response.text();
      cy.log("val value", val);
      if (val === "This Course title exist") {
        cy.wait(500);

        const paddingText = Math.random().toString(36).substring(2, 10);
        repeatCreateNewCourse("New Course 1" + paddingText);
      }
    });
  }

  function createNewCourse(courseTitle: string) {
    cy.wait(3000);
    cy.get("#courseTitleid").click().clear().type(courseTitle);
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

    cy.get("#titleErrorValue").then(($response) => {
      const val = $response.text();
      cy.log("val value", val);
      if (val === "This Course title exist") {
        cy.wait(500);

        const paddingText = Math.random().toString(36).substring(2, 10);
        repeatCreateNewCourse("New Course 1" + paddingText);
      }
    });
  }

  it("should load course manager admin view and create a course", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.wait(5000);

    cy.get("#courseLengthCheck").then(($response) => {
      const val = $response.val();
      cy.log("val value", val);
      if (val === "0") {
        cy.log("No course has been created yet...");

        cy.get("#add-new-courseMain").click();
        cy.wait(1000);
        createNewCourse("New Course 1");
      } else {
        cy.log("xxxxxxxxxx.");
        cy.get("#createCourseButtonListPage").click();
        cy.wait(1000);
        // from 10000 to 5000

        createNewCourse("New Course 1");
      }
    });
  });

  it("should load course manager admin view and delete a course", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.wait(3000);

    cy.get("#checking-course-length").then(($courseLength) => {
      const courseLenghtVal = $courseLength.val();

      if (Number(courseLenghtVal) > 0) {
        cy.get("#moreOptions4Edit1").click();
        cy.wait(2000);
        cy.get("#deleteCourseFromCard1").click();
        cy.wait(1000);
        cy.get("#deleteActionButton").click();
      }
    });
  });

  function EditCourse(courseTitle: string) {
    cy.get("#courseTitleid").click().clear().type(courseTitle);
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
  }

  it("should load course manager admin view and edit a course", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.wait(3000);

    cy.get("#checking-course-length").then(($courseLength) => {
      const courseLenghtVal = $courseLength.val();

      if (Number(courseLenghtVal) > 0) {
        cy.get("#moreOptions4Edit1").click();
        cy.wait(2000);
        cy.get("#editCourseFromCard1").click();
        cy.wait(2000);

        EditCourse("Test editing course title 1");
      } else {
        cy.get("#add-new-courseMain").click();
        cy.wait(3000);
        EditCourse("Test editing Course Title 1");
      }
    });
  });
});

export default "adminLandingPage";
