import { MouseEventHandler } from "react";
import classNames from "classnames";
import styles from "./StatusItem.module.css";

export type Status =
  | "New"
  | "Pending review"
  | "Pending Approval"
  | "Feedback provided"
  | "Approved";

interface StatusItemProps {
  label: string;
  status: Status;
  align?: "left" | "center" | "right";
  hoverable?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
  className?: string;
  dataCy?: string;
}

export default function StatusItem({
  label,
  status,
  align = "left",
  hoverable = true,
  onClick,
  className,
  dataCy,
}: StatusItemProps): JSX.Element {
  const getAlignmentClasses = () => {
    switch (align) {
      case "center":
        return "justify-center";
      case "right":
        return "justify-end";
      default:
        return "justify-start";
    }
  };

  const getStatusClass = () => {
    switch (status) {
      case "New":
        return styles.new;
      case "Pending review":
        return styles.pendingReview;
      case "Pending Approval":
        return styles.pendingApproval;
      case "Feedback provided":
        return styles.feedbackProvided;
      case "Approved":
        return styles.approved;
      default:
        return "";
    }
  };

  const handleClick = (
    e: React.MouseEvent<HTMLDivElement | HTMLButtonElement>
  ) => {
    if (hoverable && onClick) {
      onClick(e as React.MouseEvent<HTMLDivElement>);
    }
  };

  if (onClick) {
    return (
      <button
        type="button"
        className={classNames(styles.style1, className)}
        onClick={handleClick}
        data-cy={dataCy}
      >
        <div className={`${styles.style2} ${getAlignmentClasses()}`}>
          <div className={classNames(styles.label, getStatusClass())}>
            {label}
          </div>
        </div>
        <div className={styles.style3} />
      </button>
    );
  }

  return (
    <div className={classNames(styles.style1, className)} data-cy={dataCy}>
      <div className={`${styles.style2} ${getAlignmentClasses()}`}>
        <div className={classNames(styles.label, getStatusClass())}>
          {label}
        </div>
      </div>
      <div className={styles.style3} />
    </div>
  );
}
