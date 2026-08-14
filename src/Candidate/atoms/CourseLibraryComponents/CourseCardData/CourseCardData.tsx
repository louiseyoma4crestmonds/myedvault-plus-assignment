import styles from "./CourseCardData.module.css";

export type DataVariant = "Modules" | "Time" | "Quizes";

type CourseCardDataProp = {
  variant: DataVariant;
  data: string;
  isMobile: boolean;
};

function CourseCardData(props: CourseCardDataProp): JSX.Element {
  const { variant, data, isMobile } = props;

  return (
    <div className={styles.frame}>
      <img
        src={`/icons/courseLibraryIcons/${
          variant === "Modules"
            ? "module.svg"
            : variant === "Quizes"
            ? "quiz.svg"
            : variant === "Time"
            ? "time.svg"
            : null
        }`}
        width={isMobile ? 16 : 22}
        height={isMobile ? 16 : 22}
        alt="course library"
      />
      <span>{data}</span>
    </div>
  );
}

export default CourseCardData;
