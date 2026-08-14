import Image from "next/image";
import styles from "./NoSubmissionForAssignment.module.css";

export default function NoSubmissionForAssignment(): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <Image
            className={styles.style4}
            width={94}
            height={94}
            alt=""
            src="/icons/clipboard-close.svg"
          />
          <div className={styles.style5}>
            <div className={styles.style6}>
              <div className={styles.style7}>No Submissions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
