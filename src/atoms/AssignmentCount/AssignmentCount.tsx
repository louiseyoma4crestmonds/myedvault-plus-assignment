import styles from "./AssignmentCount.module.css";

import { AssignmentCountProps } from "./AssignmentCount.types";

export default function AssignmentCount({
  count,
  label,
}: AssignmentCountProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <b className={styles.style2}>
        {count} {label}
      </b>
    </div>
  );
}
