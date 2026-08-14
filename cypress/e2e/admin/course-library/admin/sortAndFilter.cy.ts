Cypress.on("uncaught:exception", () => false);

context("Test Sort and Filter in Admin view", function () {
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

  function startFilter() {
    cy.wait(1000);
    cy.get("#filterBtn").click();
    cy.wait(300);
    cy.get("#filter1").click();
    cy.get("#filter2").click();
    cy.wait(500);
    cy.get("#filterBtn").click();
  }

  function startSort() {
    cy.wait(1000);
    cy.get("#sortBtn").click();
    cy.wait(300);
    cy.get("#sort0").click();
    cy.wait(300);
    cy.get("#sortBtn").click();
    cy.wait(300);
    cy.get("#sort1").click();
  }

  it("should load course manager admin view and filter Courses if it exist", function () {
    cy.loadAdminPage(this.data.email, this.data.password);
    cy.wait(5000);

    cy.get("#courseLengthCheck").then(($response) => {
      const val = $response.val();
      cy.log("val value", val);
      if (Number(val) < 1) {
        cy.log("No course has been created yet...");

        cy.get("#add-new-courseMain").click();
        cy.wait(1000);
        createNewCourse("New Course 1");
      }

      startFilter();
      cy.wait(500);
      startSort();
    });
  });
});

export default "sortAndFilterTest";
