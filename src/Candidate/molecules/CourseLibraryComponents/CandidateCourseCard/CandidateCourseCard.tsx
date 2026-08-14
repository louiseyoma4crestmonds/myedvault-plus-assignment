import Router from "next/router";
import CourseCardData from "src/Candidate/atoms/CourseLibraryComponents/CourseCardData";

import CourseProgressBar from "src/Candidate/atoms/CourseLibraryComponents/CourseProgressBar";
import Button from "@/admin/atoms/Button";
import styles from "./CandidateCourseCard.module.css";

export type ButtonVariant = "inProgress" | "completed" | "notStarted";

type CandidateCourseCardProp = {
  courseTitle: string;
  progressStatus: ButtonVariant;
  totalModule: number;
  totalQuiz: number;
  completedCourses: number;
  totalCourse: number;
  isMobile: boolean;
  duration: string;
  courseId: number;
  userCourseId: number;
  imageUrl: string;
  indexVal: number;
};

function CandidateCourseCard(props: CandidateCourseCardProp): JSX.Element {
  const {
    courseTitle,
    progressStatus,
    totalModule,
    totalQuiz,
    completedCourses,
    totalCourse,
    isMobile,
    duration,
    courseId,
    userCourseId,
    imageUrl,
    indexVal,
  } = props;

  return (
    <div className={styles.frame}>
      <input
        type="hidden"
        id={`courseCard${indexVal}`}
        value={progressStatus}
      />
      <div className={styles.imageArea}>
        <img
          src={`${
            imageUrl === "" ? "/icons/courseLibraryIcons/note-2.svg" : imageUrl
          }`}
          alt="note"
          width={isMobile ? 48 : imageUrl === "" ? 64 : "100%"}
          height={isMobile ? 48 : imageUrl === "" ? 64 : "100%"}
          className={`${
            imageUrl === "" ? "h-[64px] w-[64px]" : "h-full  w-full"
          }   max-h-full max-w-full rounded-lg object-cover  `}
        />
      </div>
      <div className={styles.title}>{courseTitle}</div>
      <div className={styles.fullWidth}>
        <div className="w-full flex gap-x-8 phone:gap-x-2">
          <div className={styles.halfWidth}>
            <CourseCardData
              variant="Modules"
              data={`${totalModule} ${totalModule > 1 ? "Modules" : "Module"}`}
              isMobile={isMobile}
            />
          </div>
          <div className={styles.halfWidth}>
            <CourseCardData
              variant="Quizes"
              data={`${totalQuiz} ${totalQuiz > 1 ? "Quizzes" : "Quiz"}`}
              isMobile={isMobile}
            />
          </div>
        </div>
        <div className={styles.fullWidth}>
          <CourseCardData variant="Time" data={duration} isMobile={isMobile} />
        </div>
      </div>
      <div className={styles.fullWidth}>
        <CourseProgressBar
          completedCourse={completedCourses}
          courseLength={totalCourse}
          percentagePosition={"under"}
        />
      </div>

      <div>
        {progressStatus === "completed" ? (
          <Button
            variant="courseCompleted"
            onClick={() => {
              localStorage.setItem("candidate_course_id", `${courseId}`);
              localStorage.setItem(
                "candidate_user_course_id",
                `${userCourseId}`
              );
              localStorage.setItem("courseTitle", courseTitle);
              Router.push(
                "/candidate/course-library/my-courses/learners-page/course-completed"
              );
            }}
            id={`courseCardButton${indexVal}`}
          >
            View Course
          </Button>
        ) : progressStatus === "inProgress" ? (
          <Button
            variant="courseProgress"
            onClick={() => {
              localStorage.setItem("candidate_course_id", `${courseId}`);
              localStorage.setItem("courseTitle", courseTitle);
              localStorage.setItem(
                "candidate_user_course_id",
                `${userCourseId}`
              );
              Router.push("/candidate/course-library/my-courses/learners-page");
            }}
            id={`courseCardButton${indexVal}`}
          >
            Continue
          </Button>
        ) : progressStatus === "notStarted" ? (
          <Button
            variant="courseNotStarted"
            onClick={() => {
              localStorage.setItem("candidate_course_id", `${courseId}`);
              localStorage.setItem(
                "candidate_user_course_id",
                `${userCourseId}`
              );
              localStorage.setItem("courseTitle", courseTitle);

              Router.push(
                "/candidate/course-library/my-courses/course-overview"
              );
            }}
            id={`courseCardButton${indexVal}`}
          >
            View Details
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export default CandidateCourseCard;
