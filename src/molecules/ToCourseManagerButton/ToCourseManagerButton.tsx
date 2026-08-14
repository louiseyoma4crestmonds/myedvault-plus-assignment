import ButtonText from "@/atoms/ButtonText/ButtonText";
import GoToCourseIcon from "@/atoms/GoToCourseIcon";
import styles from "./ToCourseManagerButton.module.css";

export default function ToCourseManagerButton(): JSX.Element {
  return (
    <div className={styles.style1}>
      <ButtonText text="Go to course Manager" />
      <GoToCourseIcon />
    </div>
  );
}
