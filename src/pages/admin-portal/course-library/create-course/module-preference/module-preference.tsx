import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import { getSessionDetails } from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import {
  UserDetailContext,
  UserInterfaceCourseLibrary,
} from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";
import LoadingState from "@/sharedComponents/atoms/LoadingState";

import CoursePreferenceModal from "@/admin/molecules/Course-Library-Components/CoursePreferenceModal";
import styles from "./module-preference.module.css";

function ModulePreference(): JSX.Element {
  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "Course Manager",
    "All Courses",
  ]);

  const [pageReady, setPageReady] = useState(false);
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

  const subNavigationItems: any = ["all-courses"];

  const [trialText] = useState(
    <span>
      You’re on a Starter Plan, you can only create{" "}
      <span className="font-bold">TWO (2)</span> Courses
    </span>
  );
  // setTrialText
  const [isMobile, setIsMobile] = useState(false);

  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    // if (window.Tawk_API) {
    //   window.Tawk_API.hideWidget();
    // }

    localStorage.setItem("current-tab", "Course Manager");
    localStorage.setItem("sub-nav", "All Courses");

    setIsMobile(window.innerWidth <= 768);

    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace("/admin-portal/onboarding/sign-in");
      } else {
        setUserDetailsMain({
          email: response.user.user.token.token.email,
          name: response.user.user.token.token.userData.data[0].user.first_name,
          tenant_id:
            response.user.user.token.token.userData.data[0].user.tenant_id,
          tenent: response.user.user.token.token.userData.data[0].user.tenant,
          userToken: response.user.user.token.token.userData.data[0].token,
          isMobile: isMobile,
          breadCrumbs: navMenuItem,
          setBreadCrumb: setNavMenuItem,
        });

        setPageReady(true);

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
        title="Module Preference - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          <div className={styles.frame}>
            {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
            <AdminTrialTopArea TextMessage={trialText} isMobile={isMobile} />

            <CoursePreferenceModal closeModal={() => {}} isMobile={isMobile} />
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

export default ModulePreference;
