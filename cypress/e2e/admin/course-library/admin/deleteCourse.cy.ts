Cypress.on("uncaught:exception", () => false);

context("Create a Course from admin view", function () {
  beforeEach(() => {
    cy.fixture("user").then(function (data) {
      this.data = data;
    });
  });

  // function createNewCourse(courseTitle: string) {
  //   cy.get("#courseTitleid").click().clear().type(courseTitle);
  //   cy.get("#courseDescriptionId").type("Course 1 descripttuhon");
  //   cy.get("#SaveCourseButtonId").click();
  // }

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
});

export default "adminLandingPage";
