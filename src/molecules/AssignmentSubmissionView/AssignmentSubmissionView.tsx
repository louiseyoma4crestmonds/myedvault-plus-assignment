import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem";
import { SubmissionData } from "./AssignmentSubmissionView.types";
import styles from "./AssignmentSubmissionView.module.css";

interface Props {
  submissions: SubmissionData[];
}

export default function AssignmentSubmissionView({
  submissions,
}: Props): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        align="middle"
        title="Action"
        iconSrc="/icons/caret-sort.svg"
      />
      {submissions.map((submission) => (
        <AssignmentItem
          align="center"
          dataCy="assignment-item"
          key={submission.id}
          href={`/assignment/trainer/specific-submission/${submission.id}`}
          label="View"
        />
      ))}
    </div>
  );
}
