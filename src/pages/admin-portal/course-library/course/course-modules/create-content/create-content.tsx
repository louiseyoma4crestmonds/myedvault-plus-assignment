import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import { getAllUserGroup, getSessionDetails } from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import {
  UserDetailContext,
  UserInterfaceCourseLibrary,
} from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";
import LoadingState from "@/sharedComponents/atoms/LoadingState";

import CreatePageContent from "@/admin/molecules/Course-Library-Components/CreatePageContent";
import styles from "./create-content.module.css";

function CreateContent(): JSX.Element {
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

  // useEffect(()=>{
  //      location.reload();
  // },[])
  // const subNavigationItems: any = ["create-course", "all-courses"];

  const [pageIndex, setPageIndex] = useState(1);
  const [availableTask] = useState([{}]);

  // setAvailableTask
  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);

  console.log("vvv", displayUpgradeModal);

  const subNavigationItems: any = ["all-courses"];
  const [taskIsWithModule] = useState(false);
  // setTaskIsWithModule

  const [trialText, setTrialText] = useState(
    <span>
      You’re on a Starter Plan, you can only create{" "}
      <span className="font-bold">TWO (2)</span> Courses
    </span>
  );

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }
  const [availableGroups, setAvailableGroups] = useState([]);

  useEffect(() => {
    // if (window.Tawk_API) {
    //   window.Tawk_API.hideWidget();
    // }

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
        getAllUserGroup(
          response.user.user.token.token.userData.data[0].token
        ).then((response2) => {
          setAvailableGroups(response2?.data?.groups);
        });

        setPageReady(true);

        window.addEventListener("resize", handleWindowSizeChange);
        return () => {
          window.removeEventListener("resize", handleWindowSizeChange);
        };
      }
    });
  }, []);

  const updateDisplayedCourses = () => {
    //   getAvailableCourses(userDetails.tenant_id, userDetails.userToken).then(
    //     (response) => {
    //       getAllAppTask(userDetails.userToken).then((taskResponse) => {
    //         setAvailableTask(taskResponse?.data.task);
    //         setAvailableCourses(response?.data.courses);
    //         setDisplayedCourses(response?.data.courses);
    //         if (response?.data.courses.length < 1) {
    //           setNoCourseYet(true);
    //         } else {
    //           setNoCourseYet(false);
    //         }
    //         setPageReady(true);
    //       });
    //     }
    //   );
  };

  const returnToCourseList = () => {};

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"course-library"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-courses"
        breadCrumbs={navMenuItem}
        title="Create Content - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          <div className={styles.frame}>
            <AdminTrialTopArea TextMessage={trialText} isMobile={isMobile} />
            {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
            <div className={styles.addTaskContainer}>
              <CreatePageContent
                isMobile={isMobile}
                returnToCourseList={returnToCourseList}
                taskIsWithModule={taskIsWithModule}
                pageIndex={pageIndex}
                setPageIndex={setPageIndex}
                userDetails={userDetailMain}
                availableTask={availableTask}
                updateDisplayedCourses={updateDisplayedCourses}
                setDisplayUpgradeModal={setDisplayUpgradeModal}
                setTrialText={setTrialText}
                availableGroups={availableGroups}
              />
            </div>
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

export default CreateContent;
