import Image from "next/image";
import { useEffect } from "react";
import { AssignmentApprovedProps } from "./AssignmentApproved.types";
import styles from "./AssignmentApproved.module.css";

export default function AssignmentApproved({
  closeModal,
}: AssignmentApprovedProps): JSX.Element {
  useEffect(() => {
    const timer = setTimeout(() => {
      closeModal();
    }, 1020);

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, [closeModal]);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.mainContent}>
          <div className={styles.imageSection}>
            <Image
              width={96}
              height={96}
              src="/icons/tick-square.svg"
              alt="Approved"
            />
            <div className={styles.textSection}>
              <div className={styles.title}>
                Assignment Approved Successfully
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
