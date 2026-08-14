import Image from "next/image";
import Link from "next/link";
import styles from "./CourseCrdDirectionIcon.module.css";
import { CourseCard } from "./CourseCrdDirectionIcon.types";

interface CourseCrdDirectionIconProps {
  course: CourseCard;
  href?: string;
  className?: string;
}

export default function CourseCrdDirectionIcon({
  course,
  href = "/assignment/learner/course-assignment",
  className = "",
}: CourseCrdDirectionIconProps): JSX.Element {
  const courseUrl = `${href}/${course.id}`;

  return (
    <Link href={courseUrl}>
      <a
        data-cy={`direction-icon-${course.id}`}
        className={`${styles.style1} ${className}`}
      >
        <Image
          width={20}
          height={20}
          alt="Navigate to course"
          src={course.arrowIconSrc}
          className={styles.style2}
        />
      </a>
    </Link>
  );
}
