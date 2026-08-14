import Image from "next/image";
import styles from "./NoCourseImage.module.css";

export default function NoCourseImage(): JSX.Element {
  return (
    <div className={styles.style1}>
      <Image
        height={150}
        width={150}
        src="/icons/emptycourseassignment.svg"
        alt="No Course Assignments"
        className="object-contain"
      />
    </div>
  );
}
