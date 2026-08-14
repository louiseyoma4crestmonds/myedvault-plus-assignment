import Image from "next/image";
import styles from "./LearnerDropDown.module.css";

export default function LearnerDropDown(): JSX.Element {
  return (
    <div className={styles.style1}>
      <Image
        src="/icons/learnerDropdown.svg"
        alt="Dropdown menu"
        width={10}
        height={10}
      />
    </div>
  );
}
