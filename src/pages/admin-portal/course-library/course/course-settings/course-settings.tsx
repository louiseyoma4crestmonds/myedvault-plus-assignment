import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
// import { tawkLink } from "src/services/connection";
import Backdrop from "@/admin/molecules/Backdrop";
import Navigation from "@/admin/organisms/Navigation";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";

import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { UserInterfaceCourseLibrary } from "@/admin/Contexts/context";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import PublishCourseSettings from "@/admin/molecules/Course-Library-Components/PublishCourseSettings";
import {
  getCourseDetailById,
  publishCourse,
} from "src/pages/api/course-manager";
import { getAllUserGroup, getSessionDetails } from "src/pages/api/user";
import styles from "./course-settings.module.css";

function CourseSettings(): JSX.Element {
  const subNavigationItems: any = ["all-courses"];
  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "Course Manager",
    "All Courses",
    "Task List",
  ]);
  const [userDetailMain, setUserDetailsMain] =
    useState<UserInterfaceCourseLibrary>({
      email: "",
      name: "",
      tenant_id: 0,
      tenent: "",
      userToken: "",
      isMobile: false,
      breadCrumbs: navMenuItem,
      setBreadCrumb: setNavMenuItem,
    });

  const [pageReady, setPageReady] = useState(false);
  // const [availableTask, setAvailableTask] = useState([{}]);
  const [availableGroups, setAvailableGroups] = useState([]);
  const [showLoading, setShowLoading] = useState(false);
  const [estimatedTime, setEstimatedTime] = useState("00:00:00");
  const [processSuccessful, setProcessSuccessful] = useState(false);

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
          email: "",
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

        getCourseDetailById(
          Number(localStorage.getItem("editCourseId")),
          response.user.user.token.token.userData.data[0].token
        ).then((courseResponse) => {
          console.log("Edit COURSE", courseResponse);

          localStorage.setItem(
            "newCourseDuration",
            courseResponse.data.courses.course_duration
          );

          getAllUserGroup(
            response.user.user.token.token.userData.data[0].token
          ).then((response2) => {
            console.log("available groups....", response2);
            setAvailableGroups(response2?.data?.groups);

            setEstimatedTime(
              localStorage.getItem("course-duration") || "00:00:00"
            );
            setPageReady(true);
          });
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

  const closeSettingModal = () => {
    Router.push(
      {
        pathname: "/admin-portal/course-library/all-courses",
      },
      "/admin-portal/course-library/all-courses"
    );
  };

  const showFinalProcess = (courseDuration: string) => {
    setShowLoading(true);
    publishCourse(
      Number(localStorage.getItem("editCourseId")),
      `${localStorage.getItem("course-group")}`,
      courseDuration,
      userDetailMain.userToken
    ).then(() => {
      setShowLoading(false);

      setProcessSuccessful(true);
      setTimeout(() => {
        setProcessSuccessful(false);
        Router.push(
          {
            pathname: "/admin-portal/course-library/all-courses",
          },
          "/admin-portal/course-library/all-courses"
        );
      }, 1300);

      // redirect to all courses
    });
  };

  const closeProcessSuccessful = () => {
    setProcessSuccessful(false);
  };

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"course-library"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-courses"
        breadCrumbs={navMenuItem}
        title="Course Settings - Admin"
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
          {processSuccessful && (
            <ProcessSuccessfulModal
              closeModal={closeProcessSuccessful}
              action={"Deleted"}
            />
          )}
          <PublishCourseSettings
            callBack={showFinalProcess}
            availableGroups={availableGroups}
            closeModal={closeSettingModal}
            estimatedTime={estimatedTime}
            setEstimatedTime={setEstimatedTime}
            isMobile={isMobile}
          />
        </div>
        {showLoading && (
          <Backdrop>
            <LoadingState />
          </Backdrop>
        )}
      </Navigation>
    );
  }
  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default CourseSettings;
