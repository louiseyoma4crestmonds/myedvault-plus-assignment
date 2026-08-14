import TextareaWithLabel from "@/atoms/TextareaWithLabel";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import { CommentFormProps } from "./CommentForm.types";
import styles from "./CommentForm.module.css";

export default function CommentForm({
  learnerName,
  trainerFirstName,
  trainerLastName,
  value,
  onChange,
  onCancel,
  onSubmit,
  disabled = false,
  error,
  className = "",
}: CommentFormProps): JSX.Element {
  const trainerFullName =
    trainerFirstName && trainerLastName
      ? `${trainerFirstName} ${trainerLastName}`.trim()
      : null;
  return (
    <div className={`${styles.container} ${className}`}>
      {error && <div className={styles.error}>{error}</div>}
      <TextareaWithLabel
        rows={6}
        label={
          <>
            {trainerFullName ? "Add Comment for " : "Add Comment for "}
            <span className={styles.learnerName}>
              {trainerFullName
                ? `@${trainerFullName}`
                : `@${learnerName || "Student"}`}
            </span>
          </>
        }
        showOptionalLabel={false}
        placeholder="Type your comment here..."
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="mb-4"
        data-cy="comment-textarea"
      />
      <div className={styles.buttonContainer}>
        <ButtonWithoutFillColor
          label="Cancel"
          className={styles.cancelButton}
          onClick={onCancel}
          disabled={disabled}
          dataCy="comment-cancel-button"
        />
        <ButtonWithoutFillColor
          label="Send Comment"
          className={styles.submitButton}
          onClick={onSubmit}
          disabled={disabled || !value.trim()}
          dataCy="comment-submit-button"
        />
      </div>
    </div>
  );
}
