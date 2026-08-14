import React from "react";
import { ProfileInfoItemProps } from "./ProfileInfoItem.types";
import styles from "./ProfileInfoItem.module.css";

export default function ProfileInfoItem({
  label,
  value,
}: ProfileInfoItemProps): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
    </div>
  );
}
