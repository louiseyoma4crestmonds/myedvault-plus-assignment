import { useEffect, useState } from "react";
import Router, { useRouter } from "next/router";
import TaskListBackground from "@/admin/molecules/CourseManagerComponents/TaskListBackground";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Navigation from "@/admin/organisms/Navigation";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";
import { UserInterface } from "@/admin/Contexts/context";
import { getAvailableTask } from "src/pages/api/course-manager";
import { getSessionDetails } from "src/pages/api/user";

import styles from "./task-list.module.css";

function TaskList(): JSX.Element {
  const router = useRouter();
  const subNavigationItems: any = ["all-courses"];
  const [userDetailMain, setUserDetailsMain] = useState<UserInterface>();

  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "Course Manager",
    "All Courses",
    "Task List",
  ]);

  const [pageReady, setPageReady] = useState(false);
  const [availableTask, setAvailableTask] = useState([{}]);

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
          name: response?.user.user.token.token.userData.data[0].user
            .first_name,
          tenant_id:
            response?.user.user.token.token.userData.data[0].user.tenant_id,
          tenent: response?.user.user.token.token.userData.data[0].user.tenant,
          userToken: response?.user.user.token.token.userData.data[0].token,
          isMobile: isMobile,
          breadCrumbs: navMenuItem,
          setBreadCrumb: setNavMenuItem,
        });

        getAvailableTask(
          Number(localStorage.getItem("courseId")) ||
            Number(router.query.courseId),
          response?.user.user.token.token.userData.data[0].token
        ).then((taskResponse) => {
          // console.log("task to display", taskResponse)
          setAvailableTask(taskResponse?.data.task);
          setPageReady(true);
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

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"course-manager"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-courses"
        breadCrumbs={navMenuItem}
      >
        <AdminTrialTopArea
          isMobile={isMobile}
          TextMessage={
            <span>
              You’re on a Starter Plan, you can only create{" "}
              <span className="font-bold">THREE (3)</span> Modules
            </span>
          }
        />
        <div className={styles.frame}>
          <TaskListBackground
            isMobile={isMobile}
            availableTask={availableTask}
            setAvailableTask={setAvailableTask}
            userDetails={userDetailMain}
          />
        </div>
      </Navigation>
    );
  }
  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default TaskList;
