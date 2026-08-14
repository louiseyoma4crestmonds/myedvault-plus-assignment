import Image from "next/image";
import styles from "./MarkAsUnreadOption.module.css";

export default function MarkAsUnreadOption(): JSX.Element {
  return (
    <div className={styles.container}>
      <Image src="/icons/glass.svg" width={16} height={16} alt="Glass icon" />
      <div className={styles.text}>Mark as Unread</div>
    </div>
  );
}
