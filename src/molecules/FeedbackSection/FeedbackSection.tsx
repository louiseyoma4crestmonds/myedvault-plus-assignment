import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import CommentItem from "@/components/CommentsItem/CommentsItem";
import Image from "next/image";
import { getActionStatus } from "../../helpers/getActionStatus";
import { FeedbackSectionProps } from "./FeedbackSection.types";
import styles from "./FeedbackSection.module.css";

export default function FeedbackSection({
  feedbacks = [],
  onProvideFeedback,
  showForm = false,
  submissionStatus,
}: FeedbackSectionProps): JSX.Element | null {
  const hasFeedbacks = feedbacks.length > 0;

  if (!hasFeedbacks && !showForm) {
    return (
      <div className={styles.emptyState}>
        <Image
          src="/icons/empty-messages.svg"
          alt="message icon"
          width={53.3}
          height={48}
        />
        <div className={styles.emptyStateText}>
          There are no feedback provided.
        </div>

        {onProvideFeedback && submissionStatus !== "Approved" && (
          <ButtonWithoutFillColor
            label="Provide Feedback"
            className={styles.emptyStateButton}
            onClick={onProvideFeedback}
            dataCy="provide-feedback-empty-state-button"
          />
        )}
      </div>
    );
  }

  if (!hasFeedbacks && showForm) {
    return null;
  }

  return (
    <div className={styles.feedbackContainer}>
      {feedbacks.map((f) => {
        const { statusText, bgColor, textColor, iconSrc } = getActionStatus(
          f.is_action_needed
        );

        return (
          <div
            key={`feedback-${f.author}-${f.date}-${f.text.slice(0, 20)}`}
            className={styles.feedbackItem}
          >
            <div className={`${styles.statusBadge} ${bgColor}`}>
              <Image src={iconSrc} width={14} height={14} alt="status icon" />
              <div className={`${styles.statusText} ${textColor}`}>
                {statusText}
              </div>
            </div>
            <CommentItem {...f} />
          </div>
        );
      })}
    </div>
  );
}
