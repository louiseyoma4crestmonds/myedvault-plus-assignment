import React from "react";

import { ScoreSummaryCardProps } from "./ScoreSummaryCard.types";

import styles from "./ScoreSummaryCard.module.css";

export default function ScoreSummaryCard(props: ScoreSummaryCardProps) {
  const { title, score, children } = props;

  return (
    <div className={styles.scoreCardContainer}>
      <div className={styles.scoreCardBadge}>{children}</div>
      <div className={styles.scoreNumber} id={`utility${title}`}>
        {score}
      </div>
      {/*
      <span className={styles.scoreCardTitle}>{title}</span>
      <div className={styles.scoreCardContent}>
        <div className={styles.scoreCardBadge}>{children}</div>
        <span className={styles.scoreNumber} id={`utility${title}`}>
          {score}
        </span>
      </div>
      */}
    </div>
  );
}
