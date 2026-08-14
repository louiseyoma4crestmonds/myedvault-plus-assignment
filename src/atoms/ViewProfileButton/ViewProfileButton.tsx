import Image from "next/image";
import styles from "./ViewProfileButton.module.css";

export default function ViewProfileButton(): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.text}>View Profile</div>
      <Image
        src="/icons/right-arrow.svg"
        width={16}
        height={16}
        alt="Right arrow icon"
      />
    </div>
  );
}
