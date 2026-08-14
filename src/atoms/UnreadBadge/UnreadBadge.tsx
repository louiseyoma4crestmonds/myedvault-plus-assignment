import React from "react";
import styles from "./UnreadBadge.module.css";

type UnreadBadgeProps = {
  count?: number | string;
  className?: string;
};

export default function UnreadBadge({
  count = 12,
  className,
}: UnreadBadgeProps): JSX.Element {
  return (
    <div className={`${styles.container} ${className ?? ""}`}>
      <div className={styles.text}>{count}</div>
    </div>
  );
}
