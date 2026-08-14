export const T0_CREATE_COURSE_URL =
  "https://test.saas.crest-learn.com/admin-portal/course-manager/all-courses";

export const TO_CREATE_ASSIGNMENT_URL = "/assignment/trainer/create-assignment";

// Add other trainer-specific routes here as needed
export const TRAINER_ROUTES = {
  CREATE_ASSIGNMENT: "/assignment/trainer/create-assignment",
  EDIT_ASSIGNMENT: "/assignment/trainer/edit-assignment",
  NO_COURSE: "/assignment/trainer/no-course",
} as const;
