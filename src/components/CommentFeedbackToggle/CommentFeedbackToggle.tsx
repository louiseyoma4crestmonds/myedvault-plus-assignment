import { useState } from "react";
import styles from "./CommentFeedbackToggle.module.css";
import { CommentFeedbackToggleProps } from "./CommentFeedbackToggle.types";

export default function CommentFeedbackToggle({
  options,
  defaultActive,
  onToggle,
}: CommentFeedbackToggleProps): JSX.Element {
  const [active, setActive] = useState<string>(defaultActive || options[0].key);

  const handleClick = (key: string) => {
    setActive(key);
    onToggle?.(key);
  };

  const handleKeyDown = (event: React.KeyboardEvent, key: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick(key);
    }
  };

  const baseClasses = styles.style1;

  return (
    <div className={styles.style2} data-cy="comment-feedback-toggle">
      {options.map((opt) => (
        <div key={opt.key} className={styles.style3}>
          <div
            onClick={() => handleClick(opt.key)}
            onKeyDown={(event) => handleKeyDown(event, opt.key)}
            role="button"
            tabIndex={0}
            className={`${baseClasses} ${active === opt.key ? styles.style4 : styles.style5}`}
            data-cy={`tab-${opt.key}`}
          >
            {opt.label}
          </div>
        </div>
      ))}
    </div>
  );
}
