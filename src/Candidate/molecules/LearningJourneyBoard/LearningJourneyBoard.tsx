import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import LearningJourneyNavItem from "src/Candidate/atoms/LearningJourneyNavItem";
import activeIcon1 from "public/icons/activeIcon1.svg";
import inactiveIcon1 from "public/icons/overviewIconActive.svg";
import activeIcon3 from "public/icons/activeIcon3.svg";
import inactiveIcon3 from "public/icons/menu-board.svg";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import {
  getCourseDetailById,
  getUserCourses,
  getUserId,
  getUserTaskNModule,
} from "src/pages/api/course-manager";
import NoCourseCreatedYet from "src/Candidate/atoms/NoCourseCreatedYet";
import { LearningBoardProps } from "./LearningJourneyBoard.types";

// import {
//   getChildObjectives,
//   getLearningObjectives,
// } from "../../services/apiCalls/userAuthentication";

import LearningJourneyNotCompleted from "../LearningJourneyNotCompleted";
import LearningJourneyObjectivePage from "../LearningJourneyObjectivePage";
import LearningJourneyOverviewPage from "../LearningJourneyOverviewPage";
import LearningObjectiveModal from "../LearningObjectiveModal";
import NavTabs from "../NavTabs";
import styles from "./LearningJourneyBoard.module.css";

function LearningJourneyBoard(props: LearningBoardProps): JSX.Element {
  const { UserData, showRetry } = props;
  const router = useRouter();

  const [activeTab1, setActiveTab1] = useState("first");
  const [activeTab, setActiveTab] = useState("tab1");
  const [displayObjectivePage, setDisplayObjectivePage] = useState(false);
  const [displayOverviewPage, setDisplayOverviewPage] = useState(true);
  // const [learningNotCompleted, setLearningNotCompleted] = useState(false);
  const [learningNotCompleted] = useState(false);
  const [buttonText, setButtonText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [blinkState, setBlinkState] = useState(false);
  const [blinkState2, setBlinkState2] = useState(false);
  const [pageReady, setPageReady] = useState(false);

  const [mainModalTitle, setMainModalTitle] = useState(
    "Objective Completed 🎉"
  );
  const [mainMessageBody, setMainMessageBody] = useState<React.ReactNode>();
  // const dataFetchedRef = useRef(false);
  // const [userLearningObjectives] = useState<ObjectiveDataType[]>([]);
  const [totalQuiz, setTotalQuiz] = useState(0);
  const [lastObjective] = useState(false);
  const [courseSize, setCourseSize] = useState(0);

  const [width, setWidth] = useState<number>(0);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }

  const [courseDescription, setCourseDescription] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [taskNsubTask, setTaskNsubTask] = useState([]);
  const [userMainId, setUserMainId] = useState(0);

  const getCourseOverView = () => {
    getCourseDetailById(
      Number(localStorage.getItem("courseId")) || 0,
      UserData.token
    ).then((courseDetailResponse) => {
      if (courseDetailResponse.data !== undefined) {
        //  console.log("course description", courseDetailResponse.data);
        setCourseDescription(courseDetailResponse.data.courses.description);
        setCourseTitle(courseDetailResponse.data.courses.title);
        // console.log("courseDetailResponse",courseDetailResponse)
      }
    });
  };

  const getCourseTaskNsubTask = () => {
    getUserId(UserData.user.email, UserData.token).then((userIdResponse) => {
      if (userIdResponse.data.data.id !== undefined) {
        // console.log("userIdResponse", userIdResponse);
        setUserMainId(userIdResponse.data.data.id);
        getUserTaskNModule(
          Number(localStorage.getItem("courseId")),
          userIdResponse.data.data.id,
          UserData.token
        ).then((userTaskNModuleResponse) => {
          // console.log("userTaskNModuleResponse", userTaskNModuleResponse);
          console.log(courseSize);
          setTaskNsubTask(userTaskNModuleResponse?.data?.data);
          setTotalQuiz(userTaskNModuleResponse?.data?.total_quiz);
          setPageReady(true);
        });
      }
    });
  };

  useEffect(() => {
    if (
      localStorage.getItem("accessToken") === null ||
      localStorage.getItem("accessToken") === undefined
    ) {
      localStorage.setItem("accessToken", UserData.token);
    }
    if (window.Tawk_API) {
      window.Tawk_API.hideWidget();
    }

    //  const token = localStorage.getItem("accessToken"); // localStorage.getItem("tokenPass"); // Or retrieve from cookies
    // if (token && isTokenExpired(token)) {
    //   // console.log("TOKEN,,,,",token)
    //       revokeToken(localStorage.getItem("userEmail"));
    //       // signOut({ redirect: false, callbackUrl: "/logout" });
    //       destroyCookie(null, "csrftoken");
    //       destroyCookie(null, "__Secure-next-auth.callback-url");
    //       destroyCookie(null, "consentPolicy");
    //       destroyCookie(null, "__Host-next-auth.csrf-token");
    //       destroyCookie(null, "next-auth.session-token");
    //       localStorage.clear();
    //       sessionStorage.clear();

    //   signIn("credentials", {
    //     email: localStorage.getItem("emailT"),
    //     password: localStorage.getItem("tokenPass"),
    //     redirect: false,
    //   });

    //   window.location.reload();
    // } else {

    localStorage.setItem("accessToken", UserData.token);

    getUserCourses(UserData.user.email, UserData.token).then(
      (courseResponse) => {
        if (courseResponse !== null || courseResponse !== undefined) {
          //  console.log("courseResponsevvvvvv", courseResponse);

          setCourseSize(courseResponse.data.data.length);
          const targetKey = "id";
          const targetValue = Number(localStorage.getItem("courseId"));

          if (
            localStorage.getItem("courseId") === null ||
            localStorage.getItem("courseId") === undefined
          ) {
            localStorage.setItem("courseId", courseResponse.data.data[0]?.id);
          } else if (
            !courseResponse.data.data.some(
              (obj: any) => obj[targetKey] === targetValue
            )
          ) {
            localStorage.setItem("courseId", courseResponse.data.data[0]?.id);
          }

          if (courseResponse?.data?.data?.length > 0) {
            getCourseOverView();
            getCourseTaskNsubTask();
          } else {
            setPageReady(true);
          }

          // console.log("course details",localStorage.getItem("courseId"))
        }
      }
    );
    // }

    // getCourseOverView();
    // getCourseTaskNsubTask();

    setWidth(window.innerWidth);

    if (router?.query?.stage === "quiz") {
      setActiveTab("tab2");
      setDisplayObjectivePage(true);
      setDisplayOverviewPage(false);
    } else {
      setActiveTab("tab1");
      setDisplayObjectivePage(false);
      setDisplayOverviewPage(true);
    }

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const isMobile = width <= 768;

  const switchObjectiveOnMobile = (clickJourney2: string) => {
    //  console.log(".........", clickJourney2);
    if (clickJourney2 === "first") {
      setDisplayObjectivePage(false);
      setDisplayOverviewPage(true);
    } else {
      setDisplayObjectivePage(true);
      setDisplayOverviewPage(false);
    }
  };

  function getCompletedObjectiveAndQuizMessage(phase: string) {
    return (
      <div>
        You have successfully completed this {phase}! You can no longer access
        this {phase} as it has already been completed. Would you like to proceed
        to your current {phase}?
      </div>
    );
  }
  function getLockedObjectiveAndQuizMessage(phase: string) {
    return (
      <div>
        To access this {phase}, please complete the previous {phase} in this
        learning journey.
      </div>
    );
  }

  function getPremiumMessage() {
    return (
      <div>
        Upgrade to Premium for unlimited access to exclusive courses,
        personalized feedback, and more. Take your learning to the next level
        and upgrade now to unlock your full potential.
      </div>
    );
  }

  function getLastObjMessage() {
    return (
      <div>
        You have successfully completed all your objectives! Your commitment to
        growth inspires us all.
      </div>
    );
  }

  const [statePop, setStatePop] = useState("");

  const setModalValue = (title2: string) => {
    if (title2 === "Objective Completed") {
      setStatePop("Completed");
      setButtonText("objective");
      setMainModalTitle("Objective Completed 🎉");
      setMainMessageBody(getCompletedObjectiveAndQuizMessage("objective"));
    } else if (title2 === "Objective Locked") {
      setStatePop("locked");
      setButtonText("objective");
      setMainModalTitle("Objective Locked");
      setMainMessageBody(getLockedObjectiveAndQuizMessage("objective"));
    } else if (title2 === "Quiz Completed") {
      setStatePop("Completed");
      setButtonText("quiz");
      setMainModalTitle("Quiz Completed  🎉");
      setMainMessageBody(getCompletedObjectiveAndQuizMessage("quiz"));
    } else if (title2 === "Quiz Locked") {
      setStatePop("locked");
      setButtonText("quiz");
      setMainModalTitle("Quiz Locked");
      setMainMessageBody(getLockedObjectiveAndQuizMessage("quiz"));
    } else if (title2 === "Premium Feature") {
      setStatePop("premium");
      setButtonText("Upgrad to Premium");
      setMainModalTitle("Premium Feature");
      setMainMessageBody(getPremiumMessage());
    } else if (title2 === "Last Obj") {
      // setStatePop("Completed");
      setMainModalTitle("Achievement Unlocked!");
      setMainMessageBody(getLastObjMessage());
    }
  };

  if (pageReady === true && localStorage.getItem("navReady") === "true") {
    return (
      <div className={styles.frame}>
        {showModal && courseSize > 0 && (
          <LearningObjectiveModal
            message={mainMessageBody}
            title={mainModalTitle}
            buttonText={buttonText}
            setShowModal={setShowModal}
            statePop={statePop}
            setBlinkState={setBlinkState}
            setBlinkState2={setBlinkState2}
            isMobile={isMobile}
          />
        )}
        <div className={styles.titleBar}>{courseTitle}</div>
        {courseSize > 0 && (
          <div>
            <div className="laptop:hidden tablet:hidden flex justify-between">
              <LearningJourneyNavItem
                id="first"
                title={"Overview".toLowerCase()}
                activeTab1={activeTab1}
                setActiveTab1={setActiveTab1}
                switchObjectiveOnMobile={switchObjectiveOnMobile}
              />
              <LearningJourneyNavItem
                id="second"
                // title={UserData[0].user.role.toLowerCase() + " Journey"}
                title={`Modules (${taskNsubTask?.length})`}
                activeTab1={activeTab1}
                setActiveTab1={setActiveTab1}
                switchObjectiveOnMobile={switchObjectiveOnMobile}
              />
            </div>
          </div>
        )}

        <div className={styles.navFrame}>
          {courseSize > 0 && (
            <div className="w-full px-1 flex gap-2 justify-between phone:hidden">
              <NavTabs
                image1={activeIcon1}
                image2={inactiveIcon1}
                title="Overview"
                desc="Course Details"
                activeTab={activeTab}
                setDisplayObjectivePage={setDisplayObjectivePage}
                setDisplayOverviewPage={setDisplayOverviewPage}
                setActiveTab={setActiveTab}
                id="tab1"
              />
              <NavTabs
                image1={activeIcon3}
                image2={inactiveIcon3}
                title={`Modules (${taskNsubTask?.length})`}
                desc={`${taskNsubTask?.length} Module and ${totalQuiz} quiz`}
                activeTab={activeTab}
                setDisplayObjectivePage={setDisplayObjectivePage}
                setDisplayOverviewPage={setDisplayOverviewPage}
                setActiveTab={setActiveTab}
                id="tab2"
              />
            </div>
          )}

          {/* <div className="laptop:hidden tablet:hidden phone:w-full ">
            {isMobile === true ? (
              <NavTabsForMobile
                setDisplayObjectivePage={setDisplayObjectivePage}
                setDisplayOverviewPage={setDisplayOverviewPage}
              />
            ) : null}
          </div> */}
        </div>
        <div className={styles.bodyFrame}>
          <div className={styles.mainBody}>
            {learningNotCompleted === true && courseSize > 0 ? (
              <LearningJourneyNotCompleted />
            ) : displayObjectivePage === true &&
              learningNotCompleted === false &&
              courseSize > 0 ? (
              <LearningJourneyObjectivePage
                userObjectives={taskNsubTask}
                UserData={UserData}
                setShowModal={setShowModal}
                setModalValue={setModalValue}
                showRetry={showRetry}
                blinkState={blinkState}
                blinkState2={blinkState2}
                isMobile={isMobile}
                lastObjective={lastObjective}
                userMainId={userMainId}
              />
            ) : displayOverviewPage === true &&
              learningNotCompleted === false &&
              courseSize > 0 ? (
              <LearningJourneyOverviewPage
                courseDescription={courseDescription}
              />
            ) : courseSize < 1 ? (
              <div className="w-full h-full">
                <NoCourseCreatedYet />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default LearningJourneyBoard;
