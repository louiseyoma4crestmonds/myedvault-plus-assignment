import React from "react";
import classnames from "classnames";

import { ProgressStatusProps } from "./ProgressStatus.types";

import styles from "./ProgressStatus.module.css";

export default function ProgressStatus(props: ProgressStatusProps) {
  const { status } = props;

  const progressStatusClassName = classnames({
    [styles.progressStatusContainer]: true,
    [styles.progressStatusNotStated]: status === "NOT STARTED",
    [styles.progressStatusInProgress]: status === "IN PROGRESS",
    [styles.progressStatusCompleted]: status === "COMPLETED",
    [styles.progressStatusUpgrade]: status === "UPGRADE NOW",
  });

  return <div className={progressStatusClassName}>{status.toLowerCase()}</div>;
}
