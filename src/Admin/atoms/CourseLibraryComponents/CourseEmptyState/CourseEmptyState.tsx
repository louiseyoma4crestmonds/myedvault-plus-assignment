import Image from "next/image";

import styles from "./CourseEmptyState.module.css";

type TargetVariant =
  | "all"
  | "notStarted"
  | "inProgress"
  | "completed"
  | "noSearch";

type CourseEmptyStateProps = {
  target: TargetVariant;
};

function CourseEmptyState(props: CourseEmptyStateProps): JSX.Element {
  const { target } = props;

  const message =
    target === "all"
      ? "You have no course Created yet, create a course and check gain later."
      : target === "inProgress"
      ? "You have no course In Progress yet, start a course and check gain later."
      : target === "notStarted"
      ? "You have no course Started yet, start a course and check gain later."
      : target === "completed"
      ? "You have no course completed yet, start a course and check gain later."
      : target === "noSearch"
      ? "No search result for you keyword! Please check to ensure the spelling is correct."
      : "";

  return (
    <div className={styles.frame}>
      <Image
        src={`${
          target === "noSearch"
            ? "/icons/courseLibraryIcons/search-status.svg"
            : "/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/note-empty.svg"
        }`}
        width={164}
        height={164}
        alt="search"
      />
      <div className="w-full flex justify-center items-center ">
        <input type="hidden" value="0" id="candidateCourseLength" />

        <div className="w-[40%] text-[#555555] text-[20px] text-center leading-[150%] ">
          {message}
        </div>
      </div>
    </div>
  );
}

export default CourseEmptyState;
