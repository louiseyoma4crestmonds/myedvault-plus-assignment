import TextareaWithLabel from "@/atoms/TextareaWithLabel";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import { FeedbackFormProps } from "./Feedback.types";
import styles from "./FeedbackForm.module.css";

export default function FeedbackForm({
  learnerName,
  value,
  onChange,
  onCancel,
  onSubmit,
  disabled = false,
  error,
  className = "",
}: FeedbackFormProps): JSX.Element {
  return (
    <div className={`${styles.container} ${className}`}>
      {error && <div className={styles.error}>{error}</div>}
      <TextareaWithLabel
        rows={8}
        label={
          <>
            Provide Feedback for{" "}
            <span className={styles.learnerName}>
              @{learnerName || "Student"}
            </span>
          </>
        }
        showOptionalLabel={false}
        placeholder="Type your feedback here..."
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={styles.textarea}
        data-cy="feedback-textarea"
      />
      <div className={styles.buttonContainer}>
        <ButtonWithoutFillColor
          label="Cancel"
          className={styles.cancelButton}
          onClick={onCancel}
          disabled={disabled}
          dataCy="feedback-cancel-button"
        />
        <ButtonWithoutFillColor
          label="Send Feedback"
          className={styles.submitButton}
          onClick={onSubmit}
          disabled={disabled || !value.trim()}
          dataCy="feedback-submit-button"
        />
      </div>
    </div>
  );
}
