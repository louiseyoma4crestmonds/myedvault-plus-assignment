import apiCall from "src/helpers/apiCall";

/**
 * ============================================================
 *  ASSIGN AUTHORIZATION (USER LOGIN)
 * ============================================================
 * Authenticates a user by email and password via the `/users/login` API.
 * Retrieves the authentication token, tenant ID, and tenant admin status.
 *
 */
export const assignAuthorization = async (
  email: string,
  password: string
): Promise<{ token: string; tenantId: string; isTenantAdmin: boolean }> => {
  try {
    const response = await apiCall("/users/login", "POST", {
      email,
      password,
    });

    const token = response?.token;
    const tenantId = response?.user_info?.tenant_id;
    const isTenantAdmin = response?.user_info?.is_tenant_admin;

    if (!token || !tenantId || isTenantAdmin === undefined) {
      throw new Error(
        "Token or tenantId or isTenantAdmin not found in response"
      );
    }

    return { token, tenantId, isTenantAdmin };
  } catch (error: any) {
    throw new Error(error.message || "Login failed");
  }
};

/**
 * ============================================================
 *  TRAINER TENANT COURSE & ASSIGNMENT STATUS FETCH
 * ============================================================
 * Fetches whether courses and assignments exist for the trainer's tenant,
 * stores the result in sessionStorage, and returns the status.
 */

export const getTrainerCourseAssignmentStatus = async (
  token: string
): Promise<{ has_courses: boolean; has_assignments: boolean }> => {
  try {
    const endpoint = "/assignment-feature/course-assignment-status";
    const response = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    const data = response?.data ?? response;

    if (
      typeof data?.has_courses === "boolean" &&
      typeof data?.has_assignments === "boolean"
    ) {
      return {
        has_courses: data.has_courses,
        has_assignments: data.has_assignments,
      };
    }

    throw new Error("Unexpected response structure");
  } catch (error: any) {
    throw new Error(error.message || "Status fetch failed");
  }
};

/**
 * ============================================================
 *  FETCH COURSES FOR SPECIFIC TENANT
 * ============================================================
 * Fetches courses for a specific tenant using the authentication token.
 */
export const getCoursesByTenantId = async (
  tenantId: string,
  token: string
): Promise<any[]> => {
  try {
    const endpoint = `/assignment-feature/get-course/${tenantId}`;

    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    if (data && Array.isArray(data.courses)) {
      return data.courses;
    }
    return [];
  } catch {
    return [];
  }
};

/**
 * ============================================================
 *  CREATE NEW ASSIGNMENT
 * ============================================================
 * Creates a new assignment with the given form data and authentication token.
 */
export const createAssignment = async (
  formData: FormData,
  token: string
): Promise<any> => {
  try {
    const endpoint = "/assignment-feature/create-assignment";

    const response = await apiCall(endpoint, "POST", formData, {
      Authorization: `Token ${token}`,
    });

    return response;
  } catch (error: any) {
    throw new Error(error.message || "Assignment creation failed");
  }
};

/**
 * ============================================================
 *  GET ASSIGNMENTS (OPTIONAL STATUS FILTER)
 * ============================================================
 * Retrieves assignments, optionally filtered by status.
 */

export const getTenantAssignment = async (
  tenantId: number,
  token: string,
  status?: string
) => {
  try {
    let endpoint = `/assignment-feature/get-assignment/${tenantId}`;
    if (status && status !== "All") {
      endpoint += `?status=${status.toLowerCase()}`;
    }
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET ALL STATUSES
 * ============================================================
 * Retrieves all available statuses from the endpoint.
 */
export const getAllStatuses = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/status`;
    const response = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return response;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET SPECIFIC ASSIGNMENT DETAILS
 * ============================================================
 * Fetches details for a specific assignment.
 *
 * @param assignmentId - ID of the assignment to fetch
 * @param token - Authentication token
 */
export const getSpecificAssignment = async (
  assignmentId: number,
  token: string
) => {
  try {
    const endpoint = `/assignment-feature/specific-assignments/${assignmentId}`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET ALL ASSIGNMENTS FOR SPECIFIC COURSE
 * ============================================================
 * Retrieves all assignments linked to a specific course.
 *
 * @param courseId - ID of the course to fetch assignments for
 * @param token - Authentication token
 */
export const getCourseAssignments = async (courseId: number, token: string) => {
  try {
    const endpoint = `/assignment-feature/assignments-in-course/${courseId}`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    return null;
  }
};

export const updateAssignment = async (
  assignment_id: number,
  data: FormData | object,
  token: string
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/update-specific-assignment/${assignment_id}`;

    const headers: Record<string, string> = {
      Authorization: `Token ${token}`,
    };

    let requestBody: FormData | string;

    if (data instanceof FormData) {
      requestBody = data;
    } else {
      headers["Content-Type"] = "application/json";
      requestBody = JSON.stringify(data);
    }

    const response = await apiCall(endpoint, "PUT", requestBody, headers);
    return response;
  } catch (error: any) {
    // Extract server validation errors if available
    const serverMessage =
      error.response?.data?.message ||
      error.response?.data?.detail ||
      "Assignment update failed";

    throw new Error(serverMessage);
  }
};

/**
 * ============================================================
 *  DELETE ASSIGNMENT FUNCTIONALITY
 *  Deletes a specific assignment with the given assignment ID
 *  and authentication token.
 * ============================================================
 */

export const deleteAssignment = async (
  assignmentId: number,
  token: string
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/delete-specific-assignment/${assignmentId}`;

    const response = await apiCall(endpoint, "DELETE", null, {
      Authorization: `Token ${token}`,
    });

    return response;
  } catch (error: any) {
    throw new Error(error.message || "Failed to delete assignment");
  }
};

/**
 * ============================================================
 *  LEARNERS APICALL FUNCTIONALITY
 * ============================================================
 */

/**
 * ============================================================
 *  GET TENANT COURSES WITH ASSIGNMENTS FOR LEARNERS
 * ============================================================
 */
export const getTenantCoursesWithAssignments = async (
  tenantId: string | number,
  token: string
) => {
  try {
    const endpoint = `/assignment-feature/learner-get-all-assignments-in-course/${tenantId}`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching tenant courses with assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER WEEKLY STATISTICS
 * ============================================================
 */
export const getLearnerWeeklyStat = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-weekly-stat`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER MONTHLY STATISTICS
 * ============================================================
 */
export const getLearnerMonthlyStat = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-monthly-stat`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER YEARLY STATISTICS
 * ============================================================
 */
export const getLearnerYearlyStat = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-yearly-stat`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER NOT STARTED ASSIGNMENT
 * ============================================================
 */
export const getLearnerNotStartedAssignment = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-not-started-assignment`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER FEEDBACK PROVIDED ASSIGNMENT
 * ============================================================
 */
export const getLearnerFeedbackProvidedAssignment = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-feedback-provided-assignment`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER PENDING REVIEW ASSIGNMENT
 * ============================================================
 */
export const getLearnerPendingReviewAssignment = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-pending-review-assignment`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER APPROVED ASSIGNMENT
 * ============================================================
 */
export const getLearnerApprovedAssignment = async (token: string) => {
  try {
    const endpoint = `/assignment-feature/learner-get-approved-assignment`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching all submitted assignments
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER SPECIFIC ASSIGNMENT
 * ============================================================
 */
export const getLearnerAssignmentDetail = async (
  assignmentId: number,
  token: string
) => {
  try {
    const endpoint = `/assignment-feature/learner-get-specific-assignment-detail/${assignmentId}`;
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });
    return data;
  } catch (error) {
    // Error fetching assignment details
    return null;
  }
};

/**
 * ============================================================
 *  LEARNER GET ALL ASSIGNMENTS IN A SPECIFIC COURSE
 * ============================================================
 */
export const getAssignmentsByCourse = async (
  courseId: number,
  token: string
) => {
  try {
    // Starting request for courseId
    const endpoint = `/assignment-feature/learner-get-all-assignment-in-a-course/${courseId}`;
    // API endpoint configured
    // Token validation check

    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response received
    if (!data) {
      // Empty response received
    } else if (!data.assignments) {
      // No assignments in response
    }

    return data;
  } catch (error) {
    // Exception occurred during API call
    return null;
  }
};

/**
 * ============================================================
 *  SUBMIT ASSIGNMENT (FILE OR URL)
 * ============================================================
 * Allows a learner to submit an assignment by uploading a file
 * or providing a URL. Requires authentication.
 */
export const submitAssignment = async (
  assignmentId: number,
  token: string,
  submissionData: { file?: File; url_text?: string }
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/learner-submit-assignment/${assignmentId}`;

    const formData = new FormData();
    if (submissionData.file) {
      formData.append("file", submissionData.file);
    }
    if (submissionData.url_text) {
      formData.append("url_text", submissionData.url_text);
    }

    const response = await apiCall(endpoint, "POST", formData, {
      Authorization: `Token ${token}`,
    });

    return response;
  } catch (error: any) {
    throw new Error(error.message || "Assignment submission failed");
  }
};

/**
 * ============================================================
 *  GET TENANT SUBMISSION STATUS COUNTS
 * ============================================================
 * Fetches counts of submissions by status and assignments
 * without submissions for a given tenant.
 * Requires authentication.
 */
export const getTenantSubmissionStatusCounts = async (
  tenantId: number,
  token: string
): Promise<any> => {
  try {
    // Starting request for tenantId
    const endpoint = `/assignment-feature/tenant-submission-status-counts/${tenantId}`;
    // API endpoint configured
    // Token validation check

    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response received

    if (!data) {
      // Empty response received
    } else if (!data.status || data.status !== "success") {
      // Unexpected response format
    }

    return data;
  } catch (error) {
    // Exception occurred during API call
    return null;
  }
};

/**
 * ============================================================
 *  GET ASSIGNMENT SUBMISSION HISTORIES
 * ============================================================
 * Fetches previous and present submission statuses for a given assignment.
 * - If user is a trainer → must pass learner_email
 * - If user is a learner → must pass trainer_email
 * Requires authentication.
 */
export const getAssignmentSubmissionHistories = async (
  assignmentId: number,
  token: string,
  queryParams: { learner_email?: string; trainer_email?: string }
): Promise<any> => {
  try {
    // Build query string
    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/assignment-feature/assignments-submission-status/${assignmentId}${
      queryString ? `?${queryString}` : ""
    }`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET ASSIGNMENT & SUBMISSION COUNTS (Weekly, Monthly, Yearly)
 * ============================================================
 * Fetches assignments and submissions statistics for a given tenant.
 * Includes counts, percentage change, and status breakdown.
 * Requires authentication (Token).
 */
export const getAssignmentAndSubmissionCounts = async (
  tenantId: number,
  token: string
): Promise<any> => {
  try {
    // Build endpoint with tenant ID
    const endpoint = `/assignment-feature/tenants-assignment-submission-statistics/${tenantId}`;

    // Perform GET request with token
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Validate response structure
    if (!data) {
      return null;
    }

    if (
      !data.weekly ||
      !data.monthly ||
      !data.yearly ||
      !data.weekly.submissions?.status_breakdown
    ) {
      // Unexpected response format
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET ASSIGNMENT ACTIVITY HISTORIES
 * ============================================================
 * Fetches activity histories for a given assignment.
 * - If user is a trainer → must pass learner_email
 * - If user is a learner → must pass trainer_email
 * Requires authentication.
 */
export const getAssignmentActivityHistories = async (
  assignmentId: number,
  token: string,
  queryParams: { learner_email?: string; trainer_email?: string }
): Promise<any> => {
  try {
    // Build query string
    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/assignment-feature/assignments-activity-history/${assignmentId}${
      queryString ? `?${queryString}` : ""
    }`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET ASSIGNMENT COMMENTS
 * ============================================================
 * Fetches all comments between the authenticated user and the other party
 * (trainer or learner) for a given assignment.
 *
 * - If user is a trainer → must pass learner_email
 * - If user is a learner → must pass trainer_email
 * Requires authentication.
 */
export const getAssignmentComments = async (
  assignmentId: number,
  token: string,
  queryParams: { learner_email?: string; trainer_email?: string }
): Promise<any> => {
  try {
    // Build query string
    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/assignment-feature/get/comments/${assignmentId}${queryString ? `?${queryString}` : ""}`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  CREATE ASSIGNMENT COMMENT
 * ============================================================
 * Creates a new comment on an assignment.
 *
 * Required fields:
 * - assignment_id: ID of the assignment
 * - comment_text: The comment content
 * - If user is trainer → must pass learner_email
 * - If user is learner → must pass trainer_email
 * Requires authentication.
 */
export const createAssignmentComment = async (
  token: string,
  body: {
    assignment_id: number;
    comment_text: string;
    trainer_email?: string;
    learner_email?: string;
    is_assignment_approved?: boolean;
  }
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/create/comments`;

    // API request
    const data = await apiCall(endpoint, "POST", body, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET ASSIGNMENT FEEDBACK
 * ============================================================
 * Fetches all feedback between the authenticated user and the other party
 * (trainer or learner) for a given assignment.
 *
 * - If user is a trainer → must pass learner_email
 * - If user is a learner → must pass trainer_email
 * Requires authentication.
 */
export const getAssignmentFeedback = async (
  assignmentId: number,
  token: string,
  queryParams: { learner_email?: string; trainer_email?: string }
): Promise<any> => {
  try {
    // Build query string
    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/assignment-feature/get/feedback/${assignmentId}${queryString ? `?${queryString}` : ""}`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  CREATE ASSIGNMENT FEEDBACK
 * ============================================================
 * Creates a new feedback on an assignment.
 *
 * Required fields:
 * - assignment_id: ID of the assignment
 * - comment_text: The feedback content
 * - If user is trainer → must pass learner_email
 * - If user is learner → must pass trainer_email
 *
 * When trainer creates feedback, previous feedback with is_action_needed=false
 * will be updated to is_action_needed=true.
 * Requires authentication.
 */
export const createAssignmentFeedback = async (
  token: string,
  body: {
    assignment_id: number;
    comment_text: string;
    trainer_email?: string;
    learner_email?: string;
    is_action_needed?: boolean;
  }
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/create/feedback`;

    // API request
    const data = await apiCall(endpoint, "POST", body, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  APPROVE ASSIGNMENT SUBMISSION
 * ============================================================
 * Approves the latest submission by a learner for a given assignment.
 * - Only trainers (is_tenant_admin = true) can approve submissions.
 * - Required body params:
 *    - learner_email: Email of learner whose submission is being approved
 * Requires authentication.
 */
export const approveSubmission = async (
  assignmentId: number,
  token: string,
  body: { learner_email: string }
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/approve-submission/${assignmentId}`;

    // API request
    const data = await apiCall(endpoint, "POST", body, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      // Empty response received
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET LEARNER SUBMISSION
 * ============================================================
 * Fetches a specific learner's submission for a given assignment.
 *
 * - If user is a trainer → must pass learner_id
 * - If user is a learner → no need to pass learner_id (will use authenticated user)
 * Requires authentication.
 */
export const getLearnerSubmission = async (
  assignmentId: number,
  token: string,
  learnerId?: number
): Promise<any> => {
  try {
    let endpoint = `/assignment-feature/get-learner-submission/${assignmentId}`;

    // Add learner_id to endpoint if provided (for trainers)
    if (learnerId) {
      endpoint += `/${learnerId}`;
    }

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      return null;
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  GET USER ASSIGNMENT ACTIVITIES
 * ============================================================
 * Fetches the 9 most recent assignment activities for the authenticated user.
 * Returns activities where the user is either the learner or trainer.
 * Requires authentication.
 */
export const getUserAssignmentActivities = async (
  token: string
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/user-assignment-activities`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data) {
      return null;
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  UPDATE ASSIGNMENT SUBMISSION
 * ============================================================
 * Updates an existing assignment submission by either uploading a new file
 * or providing a new URL. The submission status will be reset to "Pending review".
 *
 * @param assignmentId - ID of the assignment
 * @param submissionId - ID of the submission to update
 * @param token - Authentication token
 * @param submissionData - Object containing either file or url_text
 * @returns Object containing previous and new submission details
 */
export const updateAssignmentSubmission = async (
  assignmentId: number,
  submissionId: number,
  token: string,
  submissionData: { file?: File; url_text?: string }
): Promise<{
  message: string;
  previous_submission: any;
  new_submission: any;
  resubmission_count: number;
}> => {
  try {
    const endpoint = `/assignment-feature/learner-update-submission/${assignmentId}/${submissionId}`;

    const formData = new FormData();
    if (submissionData.file) {
      formData.append("file", submissionData.file);
    }
    if (submissionData.url_text) {
      formData.append("url_text", submissionData.url_text);
    }

    const response = await apiCall(endpoint, "PUT", formData, {
      Authorization: `Token ${token}`,
    });

    return response;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.detail ||
        error.message ||
        "Failed to update submission"
    );
  }
};

/**
 * ============================================================
 *  DOWNLOAD ASSIGNMENT FILE
 * ============================================================
 * Generates a presigned URL for downloading an assignment file from S3.
 * The URL expires in 1 hour.
 *
 * Returns: download_url, file_name, file_size, file_extension
 * Requires authentication.
 */
export const downloadAssignmentFile = async (
  assignmentId: number,
  token: string
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/download-assignment/${assignmentId}`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data || data.status !== "success") {
      return null;
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  DOWNLOAD SUBMISSION FILE
 * ============================================================
 * Generates a presigned URL for downloading a submission file from S3.
 * The URL expires in 1 hour.
 *
 * Permission: Only the learner who submitted or the trainer can download.
 * Returns: download_url, file_name, file_size, file_extension
 * Requires authentication.
 */
export const downloadSubmissionFile = async (
  submissionId: number,
  token: string
): Promise<any> => {
  try {
    const endpoint = `/assignment-feature/download-submission/${submissionId}`;

    // API request
    const data = await apiCall(endpoint, "GET", null, {
      Authorization: `Token ${token}`,
    });

    // Response validation
    if (!data || data.status !== "success") {
      return null;
    }

    return data;
  } catch (error) {
    return null;
  }
};

/**
 * ============================================================
 *  MARK SUBMISSION AS NEW
 * ============================================================
 * Marks a specific submission's `isNew` flag to true.
 *
 * @param submissionId - ID of the submission to mark as new
 * @param token - Authentication token
 * @returns Object containing status, message, and updated submission state
 */
export const markSubmissionAsNew = async (
  submissionId: number,
  token: string
): Promise<{
  status: string;
  message: string;
  data: { id: number; isNew: boolean };
}> => {
  try {
    const endpoint = `/assignment-feature/mark-submission-new/${submissionId}`;

    const response = await apiCall(
      endpoint,
      "PUT",
      { isNew: true },
      {
        Authorization: `Token ${token}`,
      }
    );

    return response;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.detail ||
        error.message ||
        "Failed to mark submission as new"
    );
  }
};
