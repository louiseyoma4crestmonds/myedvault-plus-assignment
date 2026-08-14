import React, { useEffect, useRef } from "react";
import { ChatInputAreaProps } from "./ChatInputArea.types";
import styles from "./ChatInputArea.module.css";

export default function ChatInputArea({
  value,
  onChange,
}: ChatInputAreaProps): JSX.Element {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    target.style.height = "auto";
    target.style.height = `${target.scrollHeight}px`;
    onChange(target.value);
  };

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  }, [value]);

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <div className={styles.inputGroup}>
          <textarea
            ref={textareaRef}
            rows={1}
            className={`${styles.textarea} custom-scrollbar`}
            placeholder="Type message here..."
            onInput={handleInput}
            value={value}
            data-cy="chat-input-textarea"
          />
        </div>
      </div>
    </div>
  );
}
