import Image from "next/image";
import styles from "./CourseCardBottomIcon.module.css";
import { CourseCard } from "./CourseCardBottomIcon.types";

export default function CourseCardBottomIcon({
  course,
}: {
  course: CourseCard;
}): JSX.Element {
  return (
    <Image
      src={course.taskIconSrc}
      alt="Icon"
      width={21.3}
      height={21.3}
      className={styles.style1}
    />
  );
}
