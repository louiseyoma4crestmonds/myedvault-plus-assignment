import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import NoCourseImage from "@/atoms/NoCourseImage";
import styles from "./NoCourseState.module.css";

export default function NoCourseState(): JSX.Element {
  return (
    <div className={styles.style1}>
      <NoCourseImage />
      <AssignmentPageTitle
        className={styles.style2}
        title="You have No Courses assignment yet."
      />
    </div>
  );
}
