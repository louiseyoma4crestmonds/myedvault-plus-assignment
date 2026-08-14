import { useEffect, useState } from "react";
import Router from "next/router";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import CreateCourseBackground from "@/admin/molecules/CourseManagerComponents/CreateCourseBackground";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import { getSessionDetails } from "src/pages/api/user";
import { getAvailableCourses } from "src/pages/api/course-manager";

import Navigation from "src/Admin/organisms/Navigation";
import styles from "./create-course.module.css";

function CreateCoursePage(): JSX.Element {
  const [availableCourses, setAvailableCourses] = useState([]);
  const [pageReady, setPageReady] = useState(false);
  const [mode, setMode] = useState("New");

  const [userDetailMain, setUserDetailsMain] = useState<UserInterface>();
  const subNavigationItems: any = ["all-courses"];

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "Course Manager",
    "Create Course",
  ]);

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

        getAvailableCourses(
          response?.user.user.token.token.userData.data[0].user.tenant_id,
          response?.user.user.token.token.userData.data[0].token
        ).then((courseResponse) => {
          if (courseResponse !== null || courseResponse !== undefined) {
            if (localStorage.getItem("currentAction") === "editCourse") {
              setAvailableCourses(
                courseResponse.data.courses.filter(
                  (course: any) =>
                    course.id === Number(localStorage.getItem("courseId"))
                )
              );

              setMode("Edit");
            } else if (courseResponse.data.courses.length > 0) {
              setAvailableCourses(
                courseResponse.data.courses.filter(
                  (course: any) =>
                    course.tenant_id ===
                    `${response?.user.user.token.token.userData.data[0].user.tenant_id}`
                )
              );
            }
            if (courseResponse.data.courses.length >= 0) {
              setPageReady(true);
            }
          }
        });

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
        subNavigationPaneActiveItem="create-course"
        breadCrumbs={navMenuItem}
      >
        <UserDetailContext.Provider value={userDetailMain}>
          <div className={styles.frame}>
            <CreateCourseBackground
              isMobile={isMobile}
              userDetail={userDetailMain}
              availableCourses={availableCourses}
              mode={mode}
            />
          </div>
        </UserDetailContext.Provider>
      </Navigation>
    );
  }
  return (
    <div className="flex place-content-center h-screen">
      <LoadingState />
    </div>
  );
}

export default CreateCoursePage;
