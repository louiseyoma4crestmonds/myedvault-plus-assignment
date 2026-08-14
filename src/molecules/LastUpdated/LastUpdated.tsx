import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { Props } from "./LastUpdated.types";
import styles from "./LastUpdated.module.css";

export default function LastUpdated({ submissions }: Props): JSX.Element {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className={styles.style1}>
      <AssignmentColumnHeading
        title="Last updated"
        iconSrc="/icons/caret-sort.svg"
      />
      {submissions.map((submission) => (
        <AssignmentItem
          hoverable={false}
          dataCy="assignment-item"
          key={submission.id}
          href={`#`}
          label={formatDate(submission.updated_date)}
        />
      ))}
    </div>
  );
}
