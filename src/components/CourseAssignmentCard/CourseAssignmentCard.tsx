import { ReactNode } from "react";
import CourseCardBottomIcon from "@/atoms/CourseCardBottomIcon";
import CourseCardTopIcon from "@/atoms/CourseCardTopIcon";
import CourseCrdDirectionIcon from "@/atoms/CourseCrdDirectionIcon";
import styles from "./CourseAssignmentCard.module.css";

export interface CourseCard {
  id: number;
  title: string;
  assignmentsCount: number;
  iconSrc: string;
  taskIconSrc: string;
  arrowIconSrc: string;
}

interface CourseAssignmentCardProps {
  courses: CourseCard[];
  className?: string;
  children?: ReactNode;
  renderTopIcon?: (course: CourseCard) => ReactNode;
  renderBottomIcon?: (course: CourseCard) => ReactNode;
  renderDirectionIcon?: (course: CourseCard) => ReactNode;
}

export function CourseAssignmentCard({
  courses,
  className = "",
  children,
  renderTopIcon = (course) => <CourseCardTopIcon course={course} />,
  renderBottomIcon = (course) => <CourseCardBottomIcon course={course} />,
  renderDirectionIcon = (course) => <CourseCrdDirectionIcon course={course} />,
}: CourseAssignmentCardProps): JSX.Element {
  return (
    <div className={`${styles.coursesWrapper} ${className}`}>
      {courses.map((course) => (
        <div key={course.id} className={styles.courseCard}>
          <div className={styles.courseHeader}>
            <div className={styles.courseContent}>
              <div className={styles.courseTitleWrapper}>
                {renderTopIcon(course)}
                <div className={styles.courseTitle}>{course.title}</div>
              </div>
              <div className={styles.courseFooter}>
                <div className={styles.footerInfo}>
                  {renderBottomIcon(course)}
                  <div className={styles.footerText}>
                    {course.assignmentsCount} Assignments
                  </div>
                </div>
                {renderDirectionIcon(course)}
              </div>
              {children}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
