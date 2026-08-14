import Router from "next/router";
// import Script from "next/script";
import { useEffect, useState } from "react";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { getSessionDetails } from "src/pages/api/user";
import {
  getModuleQuizQuestions,
  getQuizQuestionsById,
  getTaskDetailById,
} from "src/pages/api/course-manager";
import Navigation from "@/admin/organisms/Navigation";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";
import { TaskViewAndUpdateProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import ModuleUpdateContent from "@/admin/molecules/Course-Library-Components/ModuleUpdateContent";
import styles from "./module-content.module.css";

function ModuleModule(): JSX.Element {
  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "Course Manager",
    "All Courses",
    "Course Name",
  ]);

  const subNavigationItems: any = ["all-courses"];
  const [userDetailMain, setUserDetailsMain] = useState<UserInterface>();
  const [pageReady, setPageReady] = useState(false);
  const [taskDetail, setTaskDetail] = useState<TaskViewAndUpdateProps[]>([]);
  const [quizQuestions, setQuizQuestions] = useState([]);

  const [newUserToken, setNewUserToken] = useState("");
  const [trialText, setTrialText] = useState(
    <span>
      You’re on a Starter Plan, you can only create{" "}
      <span className="font-bold">THREE (3)</span> Modules
    </span>
  );

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    localStorage.setItem("current-tab", "Course Manager");
    localStorage.setItem("sub-nav", "All Courses");

    setIsMobile(window.innerWidth <= 768);
    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace(
          {
            pathname: "/admin-portal/onboarding/sign-in",
          },
          "/admin-portal/onboarding/sign-in"
        );
      } else {
        setUserDetailsMain({
          name: response.user.user.token.token.userData.data[0].user.first_name,
          tenant_id:
            response.user.user.token.token.userData.data[0].user.tenant_id,
          tenent: response.user.user.token.token.userData.data[0].user.tenant,
          userToken: response.user.user.token.token.userData.data[0].token,
          isMobile: isMobile,
          breadCrumbs: navMenuItem,
          setBreadCrumb: setNavMenuItem,
        });
        setNewUserToken(response.user.user.token.token.userData.data[0].token);

        getTaskDetailById(
          Number(localStorage.getItem("editModuleId")),
          response.user.user.token.token.userData.data[0].token
        ).then((taskResponse) => {
          // console.log("task details..........", taskResponse);
          if (taskResponse.data?.task_details[0].task.has_children) {
            //  taskResponse.data.taskWithModule? taskResponse.data?.task_details[0].module_quiz[0].id

            getModuleQuizQuestions(
              response.user.user.token.token.userData.data[0].token
            ).then((questionResponse) => {
              // console.log("............", taskResponse.data);
              // console.log("????????????", questionResponse.data.data);
              setQuizQuestions(questionResponse.data.data);

              setTaskDetail(taskResponse.data);
              setPageReady(true);
            });
          } else if (taskResponse.data?.task_details[0]?.quiz.length > 0) {
            getQuizQuestionsById(
              taskResponse.data?.task_details[0]?.quiz[0]?.id,
              response.user.user.token.token.userToken
            ).then((questionResponse) => {
              setQuizQuestions(questionResponse.data?.data);

              // console.log("//////////", taskResponse.data);
              setTaskDetail(taskResponse?.data);
              setPageReady(true);
            });
          } else {
            setQuizQuestions([]);
            setTaskDetail(taskResponse?.data);
            setPageReady(true);
          }
        });
        setNavMenuItem([
          "Home",
          "Course Manager",
          "All Courses",
          `${localStorage.getItem("courseTitle")}`,
        ]);

        window.addEventListener("resize", handleWindowSizeChange);
        return () => {
          window.removeEventListener("resize", handleWindowSizeChange);
        };
      }
    });
  }, []);

  const refreshContent = () => {
    getTaskDetailById(
      Number(localStorage.getItem("editModuleId")) || 0,
      newUserToken
    ).then((taskResponse) => {
      //    console.log("task details for content refresh....", taskResponse);
      if (taskResponse.data?.task_details[0].task.has_children) {
        //  taskResponse.data.taskWithModule? taskResponse.data?.task_details[0].module_quiz[0].id

        getModuleQuizQuestions(newUserToken).then((questionResponse) => {
          //  console.log("............",questionResponse)
          setQuizQuestions(questionResponse.data.data);

          setTaskDetail(taskResponse.data);
          setPageReady(true);
        });
      } else {
        // console.log("ffffffffff",taskResponse)
        getQuizQuestionsById(
          taskResponse.data?.task_details[0]?.quiz[0]?.id,
          newUserToken
        ).then((questionResponse) => {
          setQuizQuestions(questionResponse.data?.data);
          setTaskDetail(taskResponse?.data);
          setPageReady(true);
        });
      }
    });
  };

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"course-library"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-courses"
        breadCrumbs={navMenuItem}
        title="Create module Content - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          {/* <Script
            strategy="lazyOnload"
            src="https://embed.tawk.to/6877fdff3606072bf84a2cf9/1j0abgbbv"
          /> */}
          <AdminTrialTopArea isMobile={isMobile} TextMessage={trialText} />
          <div className={styles.frame}>
            <ModuleUpdateContent
              isMobile={isMobile}
              taskDetail={taskDetail}
              quizQuestions={quizQuestions}
              userDetails={userDetailMain}
              setQuizQuestions={setQuizQuestions}
              refreshContent={refreshContent}
              setTrialText={setTrialText}
            />
          </div>
        </UserDetailContext.Provider>
      </Navigation>
    );
  }
  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default ModuleModule;
