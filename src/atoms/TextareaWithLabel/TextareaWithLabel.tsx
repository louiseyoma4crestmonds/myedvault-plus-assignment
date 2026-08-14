import { TextareaWithLabelProps } from "./TextareaWithLabel.types";
import styles from "./TextareaWithLabel.module.css";

export default function TextareaWithLabel({
  label,
  placeholder = "Type here...",
  value,
  onChange,
  className = "",
  // textareaClassName = "",
  required = false,
  rows = 10,
  showOptionalLabel = true,
  ...textareaProps
}: TextareaWithLabelProps): JSX.Element {
  return (
    <div
      className={`self-stretch flex flex-col justify-start items-start gap-1 ${className}`}
    >
      <div className={styles.style2} data-cy="textarea-label">
        {label} {!required && showOptionalLabel && " (Optional)"}
      </div>

      <textarea
        className={styles.style3}
        data-cy="textarea-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        {...textareaProps}
      />
    </div>
  );
}
