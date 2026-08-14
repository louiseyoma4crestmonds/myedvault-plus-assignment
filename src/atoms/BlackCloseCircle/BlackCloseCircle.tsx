import React from "react";
import Image from "next/image";
import styles from "./BlackCloseCircle.module.css";

interface BlackCloseCircleProps {
  onClick?: () => void;
}

export default function BlackCloseCircle({ onClick }: BlackCloseCircleProps) {
  return (
    <button className={styles.style1} onClick={onClick} aria-label="Close">
      <Image
        src="/icons/black-close-circle.svg"
        alt="close"
        width={24}
        height={24}
      />
    </button>
  );
}
