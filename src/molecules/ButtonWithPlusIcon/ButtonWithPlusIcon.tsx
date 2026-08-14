import ButtonText from "@/atoms/ButtonText";
import PlusIcon from "@/atoms/PlusIcon";
import Link from "next/link";
import styles from "./ButtonWithPlusIcon.module.css";

export default function ButtonWithPlusIcon(): JSX.Element {
  return (
    <Link
      href="/course-trainer/assignment/create-assignment"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={styles.style1}>
        <PlusIcon />
        <ButtonText text="Create Assignment" />
      </div>
    </Link>
  );
}
