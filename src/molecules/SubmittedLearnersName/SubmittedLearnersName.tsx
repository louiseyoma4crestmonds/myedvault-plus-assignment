import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { Props } from "./SubmittedLearnersName.types";
import styles from "./SubmittedLearnersName.module.css";

export default function SubmittedLearnersName({
  submissions,
}: Props): JSX.Element {
  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="Learners"
        iconSrc="/icons/caret-sort.svg"
      />
      {submissions.map((submission) => (
        <AssignmentItem
          dataCy="assignment-item"
          key={submission.id}
          href={`/assignment/trainer/specific-submission/${submission.id}`}
          label={submission.learner_name}
        />
      ))}
    </div>
  );
}
