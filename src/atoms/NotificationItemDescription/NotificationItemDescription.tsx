import React from "react";
import styles from "./NotificationItemDescription.module.css";

interface NotificationItemDescriptionProps {
  highlightText?: string;
  normalText: string;
  onHighlightClick?: () => void;
}

export default function NotificationItemDescription({
  highlightText,
  normalText,
  onHighlightClick,
}: NotificationItemDescriptionProps) {
  const renderText = (text: string) => {
    // Match text wrapped in single quotes ' ', double quotes " ",
    // or curly/smart quotes \u2018\u2019 and \u201C\u201D
    const parts = text.split(
      /((?:'|"|[\u2018\u201C]).*?(?:'|"|[\u2019\u201D]))/
    );

    return parts.map((part) => {
      const isQuoted =
        (part.startsWith("'") && part.endsWith("'")) ||
        (part.startsWith('"') && part.endsWith('"')) ||
        (part.startsWith("\u2018") && part.endsWith("\u2019")) ||
        (part.startsWith("\u201C") && part.endsWith("\u201D"));

      if (isQuoted && part.length > 2) {
        const content = part.slice(1, -1); // Remove surrounding quotes
        return (
          <span
            key={`quote-${content}`}
            className={styles.style4}
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onHighlightClick?.();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                onHighlightClick?.();
              }
            }}
          >
            {content}
          </span>
        );
      }

      return <span key={`text-${part}`}>{part}</span>;
    });
  };

  return (
    <div className={styles.style1}>
      {highlightText && <span className={styles.style2}>{highlightText}</span>}
      <span className={styles.style3}>
        {highlightText ? " " : ""}
        {renderText(normalText)}
      </span>
    </div>
  );
}
