import Image from "next/image";
import styles from "./GoToCourseIcon.module.css";

export default function GoToCourseIcon(): JSX.Element {
  return (
    <Image
      className={styles.style1}
      alt=""
      width={16}
      height={16}
      src="/icons/right-arrow.svg"
    />
  );
}
