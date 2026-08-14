import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { CourseAssignmentsProps } from "./CourseAssignments.types";

const spec = "/assignment/trainer/assignment-detail";

export default function CourseAssignments({
  assignments,
  width = "full",
  className = "",
  onSortClick,
  sortDirection,
}: CourseAssignmentsProps): JSX.Element {
  const widthClass =
    {
      full: "w-full",
      auto: "w-auto",
      fit: "w-fit",
    }[width] || width;

  return (
    <div
      className={`${widthClass} flex flex-col items-start justify-start ${className}`}
    >
      <AssignmentColumnHeading
        title="Assignments"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {assignments.map((assignment) => (
        <AssignmentItem
          key={assignment.id}
          href={`${spec}/${assignment.id}`}
          label={assignment.title}
        />
      ))}
    </div>
  );
}
