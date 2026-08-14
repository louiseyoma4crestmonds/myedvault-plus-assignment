import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
// import { tawkLink } from "src/services/connection";
import Backdrop from "@/admin/molecules/Backdrop";
import Navigation from "@/admin/organisms/Navigation";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";

import LoadingState from "@/sharedComponents/atoms/LoadingState";
import ModuleList from "@/admin/molecules/Course-Library-Components/ModuleList";
import { UserInterfaceCourseLibrary } from "@/admin/Contexts/context";
import { getAvailableTask } from "src/pages/api/course-manager";
import { getSessionDetails } from "src/pages/api/user";
import styles from "./course-module.module.css";

function CourseModule(): JSX.Element {
  const subNavigationItems: any = ["all-courses"];
  const [userDetailMain, setUserDetailsMain] =
    useState<UserInterfaceCourseLibrary>();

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
        Router.replace("/admin-portal/onboarding/sign-in");
      } else {
        setUserDetailsMain({
          email: response?.user.user.token.token.email,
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
          Number(localStorage.getItem("editCourseId")),
          response?.user.user.token.token.userData.data[0].token
        ).then((taskResponse) => {
          console.log("task to display", taskResponse);
          localStorage.setItem(
            "module-position",
            taskResponse?.data?.task?.length
          );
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
        activeNavigationPaneItem={"course-library"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-courses"
        breadCrumbs={navMenuItem}
        title="Create module - Admin"
      >
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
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
          <ModuleList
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

export default CourseModule;
