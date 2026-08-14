import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import Image from "next/image";
import CommentItem from "@/components/CommentsItem";
import { useState, useEffect, useCallback } from "react";
import CommentFeedbackToggle from "@/components/CommentFeedbackToggle";
import FeedbackSection from "@/molecules/FeedbackSection";
import CommentForm from "@/molecules/CommentForm";
import FeedbackForm from "@/molecules/FeedbackForm/FeedbackForm";
import { useScreenSize } from "@/hooks/screenSize";
import MobileDropDownArrow from "@/atoms/MobileDropDownArrow";
import {
  getAssignmentComments,
  createAssignmentComment,
  getAssignmentFeedback,
  createAssignmentFeedback,
} from "../../services/apiCalls/assignment";
import styles from "./CommentOnSubmission.module.css";
import {
  CommentOnSubmissionProps,
  CommentData,
} from "./CommentOnSubmission.types";

export default function CommentOnSubmission({
  onShowSuccessModal,
  onFeedbackSuccess,
  assignmentId,
  learnerEmail,
  learnerName,
  trainerEmail,
  onRefreshStatusHistory,
  onFormActive,
  submissionStatus,
}: CommentOnSubmissionProps): JSX.Element {
  const [trainerName, setTrainerName] = useState({
    firstName: "",
    lastName: "",
  });
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [activeTab, setActiveTab] = useState(
    trainerEmail ? "feedback" : "comments"
  );

  // Notify parent when feedback form becomes active/inactive
  useEffect(() => {
    if (onFormActive) {
      // Only notify when in feedback tab and form is active
      onFormActive(activeTab === "feedback" && showFeedbackForm);
    }
  }, [showFeedbackForm, onFormActive, activeTab]);

  const [comments, setComments] = useState<any[]>([]);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // const [totalComments, setTotalComments] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { isMobile } = useScreenSize();

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Function to format date
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString)
        .toLocaleString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
        .replace(",", "");
    } catch {
      return dateString;
    }
  };

  // Function to get author name from first and last name
  const getAuthorName = (firstName: string, lastName: string) => {
    // Capitalize first letter of each name
    const formattedFirstName =
      firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    const formattedLastName =
      lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
    return `${formattedFirstName} ${formattedLastName}`;
  };

  // Fetch comments
  const fetchComments = useCallback(async () => {
    // Need either learnerEmail (for trainer) or trainerEmail (for learner)
    if (!assignmentId || (!learnerEmail && !trainerEmail)) return;

    setLoading(true);
    setError(null);

    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        setError("Authentication token not found");
        return;
      }

      // Build query params based on which email is provided
      const queryParams: { learner_email?: string; trainer_email?: string } =
        {};
      if (learnerEmail) {
        queryParams.learner_email = learnerEmail;
      }
      if (trainerEmail) {
        queryParams.trainer_email = trainerEmail;
      }

      const response = await getAssignmentComments(
        assignmentId,
        token,
        queryParams
      );
      if (response?.comments?.length > 0) {
        // Get trainer's name from the first comment
        const firstComment = response.comments[0];
        if (firstComment.trainer_first_name || firstComment.trainer_last_name) {
          setTrainerName({
            firstName: firstComment.trainer_first_name || "",
            lastName: firstComment.trainer_last_name || "",
          });
        }
        // Map API response to component format
        const mappedComments = response.comments.map((item: CommentData) => ({
          author: getAuthorName(
            item.commenter_first_name,
            item.commenter_last_name
          ),
          type: "Comment" as const, // You can enhance this logic based on your needs
          date: formatDate(item.created_at),
          text: item.comment_text,
        }));
        setComments(mappedComments);
        // setTotalComments(response.total_comments || mappedComments.length);
      } else {
        setComments([]);
        // setTotalComments(0);
      }
    } catch (err) {
      setError("Failed to load comments");
      setComments([]);
      // setTotalComments(0);
    } finally {
      setLoading(false);
    }
  }, [assignmentId, learnerEmail, trainerEmail]);

  // Fetch feedbacks
  const fetchFeedbacks = useCallback(async () => {
    // Need either learnerEmail (for trainer) or trainerEmail (for learner)
    if (!assignmentId || (!learnerEmail && !trainerEmail)) return;

    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        return;
      }

      // Build query params based on which email is provided
      const queryParams: { learner_email?: string; trainer_email?: string } =
        {};
      if (learnerEmail) {
        queryParams.learner_email = learnerEmail;
      }
      if (trainerEmail) {
        queryParams.trainer_email = trainerEmail;
      }

      const response = await getAssignmentFeedback(
        assignmentId,
        token,
        queryParams
      );

      // Feedback API Response processed

      if (response && response.feedback && Array.isArray(response.feedback)) {
        // Map API response to component format
        const mappedFeedbacks = response.feedback.map((item: any) => ({
          author: getAuthorName(
            item.commenter_first_name,
            item.commenter_last_name
          ),
          type: "Feedback" as const,
          date: formatDate(item.created_at),
          text: item.comment_text,
          is_action_needed: item.is_action_needed,
        }));
        setFeedbacks(mappedFeedbacks);
      } else {
        setFeedbacks([]);
      }
    } catch (err) {
      setFeedbacks([]);
    }
  }, [assignmentId, learnerEmail, trainerEmail]);

  const handleProvideFeedback = () => {
    setShowFeedbackForm(true);
  };

  const handleCancelFeedback = () => {
    setShowFeedbackForm(false);
  };

  const handleSubmitFeedback = async () => {
    if (
      !assignmentId ||
      (!learnerEmail && !trainerEmail) ||
      !commentText.trim()
    ) {
      setSubmitError(
        activeTab === "comments"
          ? "Please enter a comment"
          : "Please enter feedback"
      );
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        setSubmitError("Authentication token not found");
        return;
      }

      let response;

      // Build request body based on which email is provided
      const requestBody: any = {
        assignment_id: assignmentId,
        comment_text: commentText.trim(),
      };

      if (learnerEmail) {
        requestBody.learner_email = learnerEmail;
      }
      if (trainerEmail) {
        requestBody.trainer_email = trainerEmail;
      }

      if (activeTab === "comments") {
        // Create comment
        response = await createAssignmentComment(token, requestBody);
      } else {
        // Create feedback
        response = await createAssignmentFeedback(token, requestBody);
      }

      if (response) {
        // Success - refresh data and close form
        if (activeTab === "comments") {
          await fetchComments();
        } else {
          await fetchFeedbacks();
        }

        setShowFeedbackForm(false);
        setCommentText("");

        // Show success modal if provided
        if (activeTab === "comments" && onShowSuccessModal) {
          onShowSuccessModal();
        } else if (activeTab === "feedback" && onFeedbackSuccess) {
          onFeedbackSuccess();
        } else if (onShowSuccessModal) {
          // Fallback to onShowSuccessModal if onFeedbackSuccess is not provided
          onShowSuccessModal();
        }

        // Refresh status history and pass whether this was a feedback submission
        onRefreshStatusHistory(activeTab === "feedback");
      } else {
        setSubmitError(
          `Failed to submit ${activeTab === "comments" ? "comment" : "feedback"}. Please try again.`
        );
      }
    } catch (submitErr) {
      setSubmitError(
        `Failed to submit ${activeTab === "comments" ? "comment" : "feedback"}. Please try again.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleTextareaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setCommentText(event.target.value);
    setSubmitError(null); // Clear error when user starts typing
  };

  // Get trainer's name from session storage on component mount
  useEffect(() => {
    try {
      const userData = sessionStorage.getItem("userData");
      if (userData) {
        const user = JSON.parse(userData);
        setTrainerName({
          firstName: user.first_name || "",
          lastName: user.last_name || "",
        });
      }
    } catch (e) {
      // Error is handled by the component's state
    }
  }, []);

  // Fetch comments and feedbacks on component mount and when dependencies change
  useEffect(() => {
    fetchComments();
    fetchFeedbacks();
  }, [fetchComments, fetchFeedbacks]);

  return (
    <div data-property-1="3 Comments" className={`${styles.container} group`}>
      <div className={styles.mobileHeader}>
        <div className={styles.title}>Comments & Feedback</div>
        <div className={styles.mobileToggle}>
          <MobileDropDownArrow onClick={handleToggleCollapse} />
        </div>
      </div>

      <div className={styles.divider} />

      {!isCollapsed && (
        <div className={styles.tabSection}>
          <CommentFeedbackToggle
            options={
              trainerEmail
                ? [
                    { key: "feedback", label: "Feedback" },
                    { key: "comments", label: "Comments" },
                  ]
                : [
                    { key: "comments", label: "Comments" },
                    { key: "feedback", label: "Feedback" },
                  ]
            }
            defaultActive={trainerEmail ? "feedback" : "comments"}
            onToggle={setActiveTab}
          />

          {/* Only show buttons in header on desktop */}
          {!isMobile &&
            activeTab === "comments" &&
            !showFeedbackForm &&
            comments.length > 0 && (
              <ButtonWithoutFillColor
                className={styles.desktopButton}
                imageAlt="feedback button"
                imageSrc="/icons/blue-plus.svg"
                label="Comment"
                onClick={handleProvideFeedback}
                dataCy="add-comment-button"
              />
            )}

          {!isMobile &&
            activeTab === "feedback" &&
            !showFeedbackForm &&
            feedbacks.length > 0 &&
            learnerEmail && // Only show for trainers (when learnerEmail exists)
            submissionStatus !== "Approved" && ( // Hide if submission is approved
              <ButtonWithoutFillColor
                className={styles.desktopButton}
                imageAlt="feedback button"
                imageSrc="/icons/blue-plus.svg"
                label="Provide Feedback"
                onClick={handleProvideFeedback}
              />
            )}
        </div>
      )}

      <div className={styles.divider} />

      {/* Only show buttons below divider on mobile */}
      {isMobile &&
        !isCollapsed &&
        activeTab === "comments" &&
        !showFeedbackForm &&
        comments.length > 0 && (
          <ButtonWithoutFillColor
            className={styles.mobileButton}
            imageAlt="feedback button"
            imageSrc="/icons/blue-plus.svg"
            label="Comment"
            onClick={handleProvideFeedback}
            dataCy="add-comment-button-mobile"
          />
        )}

      {/* Mobile feedback button only shows when there are existing feedbacks and user is trainer */}
      {isMobile &&
        activeTab === "feedback" &&
        !showFeedbackForm &&
        feedbacks.length > 0 &&
        learnerEmail && // Only show for trainers (when learnerEmail exists)
        submissionStatus !== "Approved" && ( // Hide if submission is approved
          <ButtonWithoutFillColor
            className={styles.mobileButton}
            imageAlt="feedback button"
            imageSrc="/icons/blue-plus.svg"
            label="Provide Feedback"
            onClick={handleProvideFeedback}
          />
        )}

      {/* Content area */}
      {!isCollapsed && (
        <div className={styles.contentArea}>
          {activeTab === "feedback" ? (
            <FeedbackSection
              feedbacks={feedbacks}
              onProvideFeedback={
                learnerEmail && submissionStatus !== "Approved"
                  ? handleProvideFeedback
                  : undefined
              }
              showForm={showFeedbackForm && !!learnerEmail} // Only show feedback form for trainers
              submissionStatus={submissionStatus}
            />
          ) : loading ? (
            <div className={styles.loadingState}>
              <div className={styles.loadingText}>Loading comments...</div>
            </div>
          ) : error ? (
            <div className={styles.errorState}>
              <div className={styles.errorText}>{error}</div>
            </div>
          ) : comments.length === 0 && !showFeedbackForm ? (
            <div className={styles.emptyState}>
              <Image
                src="/icons/empty-messages.svg"
                alt="message icon"
                width={53.3}
                height={48}
              />
              <div className={styles.emptyStateText}>
                There are no comments provided.
              </div>
              <ButtonWithoutFillColor
                label="Add Comment"
                className={styles.emptyStateButton}
                onClick={handleProvideFeedback}
                dataCy="add-comment-empty-state-button"
              />
            </div>
          ) : comments.length === 0 && showFeedbackForm ? null : (
            comments.map((c) => (
              <CommentItem
                key={`comment-${c.author}-${c.date}-${c.text.slice(0, 20)}`}
                {...c}
              />
            ))
          )}
        </div>
      )}

      {/* Show comment/feedback form when not collapsed */}
      {showFeedbackForm && !isCollapsed && (
        <div className={styles.formContainer}>
          {activeTab === "feedback" ? (
            // Only show feedback form for trainers (when learnerEmail exists)
            learnerEmail ? (
              <FeedbackForm
                learnerName={learnerName}
                value={commentText}
                onChange={handleTextareaChange}
                onCancel={handleCancelFeedback}
                onSubmit={handleSubmitFeedback}
                disabled={submitting}
                error={submitError}
              />
            ) : null
          ) : (
            // Always show comment form for both trainers and learners
            <CommentForm
              learnerName={trainerEmail ? undefined : learnerName}
              trainerFirstName={
                trainerEmail ? trainerName.firstName : undefined
              }
              trainerLastName={trainerEmail ? trainerName.lastName : undefined}
              value={commentText}
              onChange={handleTextareaChange}
              onCancel={handleCancelFeedback}
              onSubmit={handleSubmitFeedback}
              disabled={submitting}
              error={submitError}
            />
          )}
        </div>
      )}
    </div>
  );
}
