Cypress.on("uncaught:exception", () => false);

context("Create a Course from admin view", function () {
  beforeEach(() => {
    cy.fixture("user").then(function (data) {
      this.data = data;
    });
  });

  function createNewCourse(courseTitle: string) {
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

        createNewCourse("Test editing course title 1");
      } else {
        cy.get("#add-new-courseMain").click();
        cy.wait(3000);
        createNewCourse("Test editing Course Title 1");
      }
    });
  });
});

export default "adminLandingPage";
