import Router from "next/router";
import { useState } from "react";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import {
  updateUserCourseStartTimeByCourseId,
  updateUserCourseStatusByCourseId,
} from "src/pages/api/course-manager";
import CourseAnalysisData from "../CourseAnalysisData";
import Backdrop from "../../Backdrop";
import styles from "./CourseAnalysis.module.css";

type CourseAnalysisProps = {
  isMobile: boolean;
  courseTitle: string;
  totalModule: number;
  totalQuiz: number;
  totalVideo: number;
  totalDoc: number;
  token: string;
  startNewModuleAndTask: () => void;
  videoTotalTime: string;
  documentTotalTime: string;
  lastUpdated: string;
};

function CourseAnalysis(props: CourseAnalysisProps): JSX.Element {
  const {
    isMobile,
    courseTitle,
    totalModule,
    totalQuiz,
    totalVideo,
    totalDoc,
    token,
    startNewModuleAndTask,
    videoTotalTime,
    documentTotalTime,
    lastUpdated,
  } = props;

  console.log("TESTING durAtION", videoTotalTime, "BBBB", documentTotalTime);

  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className={styles.frame}>
      {isLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}

      <div className={`${styles.buttonArea} ${isMobile ? "mt-6" : ""}`}>
        <Button
          variant="saasPrimaryBlue"
          width="full"
          onClick={() => {
            setIsLoading(true);
            updateUserCourseStatusByCourseId(
              Number(`${localStorage.getItem("candidate_course_id")}`),
              "IN PROGRESS",
              token
            ).then(() => {
              updateUserCourseStartTimeByCourseId(
                Number(`${localStorage.getItem("candidate_user_course_id")}`),
                token
              ).then(() => {
                startNewModuleAndTask();
                Router.push(
                  "/candidate/course-library/my-courses/learners-page"
                );
                setIsLoading(false);
              });

              //   }
            });
          }}
          id="start-course-overviewBtn"
        >
          <p className="w-full flex justify-center items-center">
            {" "}
            Start Course
          </p>
        </Button>
      </div>

      {isMobile && <div className={styles.titleArea}>{courseTitle}</div>}

      <CourseAnalysisData
        layout="portrait"
        isMobile={isMobile}
        totalModule={totalModule}
        totalQuiz={totalQuiz}
        totalVideo={totalVideo}
        totalDoc={totalDoc}
        videoDuration={videoTotalTime}
        docDuration={documentTotalTime}
        lastUpdated={lastUpdated}
      />
    </div>
  );
}

export default CourseAnalysis;
