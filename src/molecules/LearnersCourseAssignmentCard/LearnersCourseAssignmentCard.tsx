import {
  CourseAssignmentCard,
  CourseCard,
} from "@/components/CourseAssignmentCard/CourseAssignmentCard";
import { LearnersCourseAssignmentCardProps } from "./LearnersCourseAssignmentCard.types";

export default function LearnersCourseAssignmentCard({
  courses,
}: LearnersCourseAssignmentCardProps): JSX.Element {
  // Transform the API courses to match the CourseCard type
  const transformedCourses: CourseCard[] = courses.map((course) => ({
    id: course.id,
    title: course.title,
    assignmentsCount: course.assignment_count,
    iconSrc: "/icons/courseCardIcon.svg",
    taskIconSrc: "/icons/taskSquare.svg",
    arrowIconSrc: "/icons/neutralArrowRight.svg",
  }));

  return <CourseAssignmentCard courses={transformedCourses} />;
}
