import Image from "next/image";
import styles from "./CourseCardTopIcon.module.css";
import { CourseCard } from "./CourseCardTopIcon.types";

export default function CourseCardTopIcon({
  course,
}: {
  course: CourseCard;
}): JSX.Element {
  return (
    <Image
      src={course.iconSrc}
      alt="Icon"
      width={21.3}
      height={21.3}
      className={styles.style1}
    />
  );
}
