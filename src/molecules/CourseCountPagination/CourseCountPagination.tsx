import AssignmentCount from "@/atoms/AssignmentCount/AssignmentCount";
import Image from "next/image";
import styles from "./CourseCountPagination.module.css";

export default function CourseCountPagination(): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentCount count={6} label="Courses" />

      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>Show</div>
          <div className={styles.style5}>
            <div className={styles.style6}>
              <div className={styles.style7}>
                <div className={styles.style8}>
                  <div className={styles.style9}>
                    <div className={styles.style10}>10</div>
                  </div>
                  <Image
                    width={16}
                    height={16}
                    alt=""
                    src="/icons/sm-triangle-down.svg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.style11}>
          <div className={styles.style12}>
            <div className={styles.style13}>1</div>
          </div>
        </div>
      </div>
    </div>
  );
}
