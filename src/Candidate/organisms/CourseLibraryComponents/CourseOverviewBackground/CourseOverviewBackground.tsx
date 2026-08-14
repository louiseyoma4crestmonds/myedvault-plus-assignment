import router from "next/router";
import { useEffect, useState } from "react";
import Image from "next/future/image";
import Link from "next/link";
import Button from "src/Candidate/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { CourseBackgroundProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import CourseAnalysis from "src/Candidate/molecules/CourseLibraryComponents/CourseAnalysis";
import CrestlearnNavArea from "src/Candidate/molecules/CrestlearnNavArea";
import {
  getCourseById4CourseLibrary,
  getUserScore,
  updateModuleStatus4CourseLibrary,
  updateTaskStatus4CourseLibrary,
} from "src/pages/api/course-manager";

import OverviewPage from "./OverviewPage";
import ModuleDetailPage from "./ModuleDetailPage";
import styles from "./CourseOverviewBackground.module.css";

function CourseOverviewBackground(props: CourseBackgroundProps): JSX.Element {
  const { UserData, isMobile } = props;

  const [tabIndex, setTabIndex] = useState(1);
  const [pageReady, setPageReady] = useState(false);
  const [courseDetails, setCourseDetails] = useState<any>();
  const [videoTotalDuration, setVideoTotalDuration] = useState("00:00:00");
  const [docTotalDuration, setDocTotalDuration] = useState("00:00:00");
  const [score, setScore] = useState<any>(0);
  const [usersName, setUsersName] = useState<any>();
  const [role, setRole] = useState<any>("");

  console.log(setRole);
  function timestrToSec(timestr: any) {
    const parts = timestr.split(":");
    return parts[0] * 3600 + parts[1] * 60 + +parts[2];
  }

  function pad(num: any) {
    if (num < 10) {
      return "0" + num;
    }
    return "" + num;
  }

  function formatTime(seconds: any) {
    const hours = Math.floor(seconds / 3600);
    let newSeconds = seconds;
    newSeconds -= hours * 3600;
    const minutes = Math.floor(newSeconds / 60);
    newSeconds -= minutes * 60;
    return [pad(hours), pad(minutes), pad(newSeconds)].join(":");
  }

  useEffect(() => {
    getCourseById4CourseLibrary(
      UserData.token,
      Number(`${localStorage.getItem("candidate_course_id")}`)
    ).then((res) => {
      setCourseDetails(res.data.data);
      // console.log("TESTING COURSE DETAILS", res.data.data);

      let videoDuration = "00:00:00";
      let docDuration = "00:00:00";

      // console.log("SSSSSSSSSS", res.data?.data?.user_module);

      if (res.data?.data?.user_module.length > 0) {
        res.data?.data?.user_module.forEach((module: any) => {
          if (module.module.has_children) {
            module.module.module_task.forEach((moduleTask: any) => {
              if (moduleTask.content_type.split("/")[0] === "video") {
                const totalSeconds =
                  timestrToSec(videoDuration) +
                  (moduleTask.duration === ""
                    ? 0
                    : timestrToSec(moduleTask.duration));
                const totalTimeFormatted = formatTime(totalSeconds);
                videoDuration = totalTimeFormatted;
              } else {
                const totalSeconds =
                  timestrToSec(docDuration) +
                  (moduleTask.duration === ""
                    ? 0
                    : timestrToSec(moduleTask.duration));
                // timestrToSec(moduleTask.duration);
                const totalTimeFormatted = formatTime(totalSeconds);
                docDuration = totalTimeFormatted;
              }
            });
          } else if (module.module.content_type.split("/")[0] === "video") {
            const totalSeconds =
              timestrToSec(videoDuration) +
              timestrToSec(module.module.duration);
            const totalTimeFormatted = formatTime(totalSeconds);
            videoDuration = totalTimeFormatted;
          } else {
            const totalSeconds =
              timestrToSec(docDuration) + timestrToSec(module.module.duration);
            const totalTimeFormatted = formatTime(totalSeconds);
            docDuration = totalTimeFormatted;
          }
        });
        setVideoTotalDuration(videoDuration);
        setDocTotalDuration(docDuration);
      }

      if (UserData.token !== undefined) {
        getUserScore(0, UserData.token).then((scoreResponse) => {
          setScore(scoreResponse?.data?.total_score);
        });
      }

      setUsersName(`${UserData.user.first_name} ${UserData.user.last_name}`);
      setPageReady(true);
    });
  }, []);

  // The two times to add
  // var time1 = "02:24:00";
  // var time2 = "03:05:21";

  // // Calculate the total time
  // var totalSeconds = timestrToSec(time1) + timestrToSec(time2);
  // var totalTimeFormatted = formatTime(totalSeconds);

  // console.log(totalTimeFormatted); // Output: "05:29:21"

  const startNewModuleAndTask = () => {
    //  console.log("greater than zero", courseDetails);
    if (courseDetails.user_module.length > 0) {
      // console.log("greater than zero");
      updateModuleStatus4CourseLibrary(
        courseDetails.user_module[0].module.module_id,
        Number(`${localStorage.getItem("candidate_user_course_id")}`),
        "IN PROGRESS",
        UserData.token
      ).then(() => {
        if (courseDetails.user_module[0].module.module_task.length > 0) {
          updateTaskStatus4CourseLibrary(
            courseDetails.user_module[0].module.module_task[0].task_id,
            "IN PROGRESS",
            UserData.token
          );
        }
      });
    }
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
        <div className={styles.titleArea}>
          <Link href="/">
            <a>
              <Image
                src="/logo-light.svg"
                alt="MyEdVault"
                width={166}
                height={37}
              />
            </a>
          </Link>
          <CrestlearnNavArea
            userScore={score}
            userName={usersName}
            userRole={role}
          />
        </div>
        <div className={styles.overviewFrame}>
          <div className={styles.innerFrame}>
            <div className={styles.rightPane}>
              <div className={styles.topPane}>
                <Button
                  variant="secondaryBlackFrame"
                  onClick={() => {
                    router.push(
                      "/candidate/course-library/my-courses/all-courses"
                    );
                  }}
                  width={"normal"}
                >
                  <span className="flex items-center justify-center gap-x-2">
                    <img
                      src="/icons/courseLibraryIcons/arrow-left.svg"
                      width={16}
                      height={16}
                      alt="arrow"
                    />
                    <span className="text-[#262626] text-[16px]">
                      Back to All Courses
                    </span>
                  </span>
                </Button>
              </div>

              {isMobile && (
                <div className={`${styles.tabArea} `}>
                  <div
                    className={`${
                      tabIndex === 1 ? styles.overviewTab : styles.moduleTab
                    }`}
                    onClick={() => {
                      setTabIndex(1);
                    }}
                    tabIndex={0}
                    onKeyDown={() => {}}
                    role="button"
                  >
                    Overview
                  </div>
                  <div
                    className={`${
                      tabIndex === 1 ? styles.moduleTab : styles.overviewTab
                    }`}
                    onClick={() => {
                      setTabIndex(2);
                    }}
                    tabIndex={0}
                    onKeyDown={() => {}}
                    role="button"
                  >
                    Modules
                  </div>
                </div>
              )}
              {isMobile && tabIndex === 1 && (
                <CourseAnalysis
                  isMobile={isMobile}
                  courseTitle={courseDetails.title}
                  totalModule={courseDetails.number_of_module}
                  totalQuiz={courseDetails.number_of_quiz}
                  totalVideo={courseDetails.total_video}
                  totalDoc={courseDetails.total_doc}
                  token={UserData.token}
                  startNewModuleAndTask={startNewModuleAndTask}
                  videoTotalTime={videoTotalDuration}
                  documentTotalTime={docTotalDuration}
                  lastUpdated={courseDetails.date_updated}
                />
              )}
              {!isMobile && (
                <CourseAnalysis
                  isMobile={isMobile}
                  courseTitle={courseDetails.title}
                  totalModule={courseDetails.number_of_module}
                  totalQuiz={courseDetails.number_of_quiz}
                  totalVideo={courseDetails.total_video}
                  totalDoc={courseDetails.total_doc}
                  token={UserData.token}
                  startNewModuleAndTask={startNewModuleAndTask}
                  videoTotalTime={videoTotalDuration}
                  documentTotalTime={docTotalDuration}
                  lastUpdated={courseDetails.date_updated}
                />
              )}
            </div>

            <div className={styles.leftPane}>
              {!isMobile && (
                <div className={styles.tabArea}>
                  <div
                    className={`${
                      tabIndex === 1 ? styles.overviewTab : styles.moduleTab
                    }`}
                    onClick={() => {
                      setTabIndex(1);
                    }}
                    tabIndex={0}
                    onKeyDown={() => {}}
                    role="button"
                    id="OverviewBtn"
                  >
                    Overview
                  </div>
                  <div
                    className={`${
                      tabIndex === 1 ? styles.moduleTab : styles.overviewTab
                    }`}
                    onClick={() => {
                      setTabIndex(2);
                    }}
                    tabIndex={0}
                    onKeyDown={() => {}}
                    role="button"
                    id="ModuleBtn"
                  >
                    Modules
                  </div>
                </div>
              )}

              {!isMobile && (
                <div className={styles.titleArea2}>{courseDetails.title}</div>
              )}

              {tabIndex === 1 ? (
                <OverviewPage courseDescription={courseDetails.description} />
              ) : (
                <ModuleDetailPage modules={courseDetails.user_module} />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default CourseOverviewBackground;
