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
import CreateModuleMainPage from "@/admin/molecules/Course-Library-Components/CreateModuleMainPage";
import {
  getAvailableTask,
  getCourseDetailById,
} from "src/pages/api/course-manager";
import styles from "./create-module.module.css";

function CreateModule(): JSX.Element {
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

  const [pageIndex, setPageIndex] = useState(0);
  const [availableTask, setAvailableTask] = useState([{}]);
  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);

  console.log(displayUpgradeModal);

  const subNavigationItems: any = ["all-courses"];
  const [taskIsWithModule, setTaskIsWithModule] = useState(false);

  const [trialText, setTrialText] = useState(
    <span>
      You’re on a Starter Plan, you can only create{" "}
      <span className="font-bold">TWO (2)</span> Courses
    </span>
  );

  const [courseTitle, setCourseTitle] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    // if (window.Tawk_API) {
    //   window.Tawk_API.hideWidget();
    // }

    // if(localStorage.getItem("course-preference")!==undefined && localStorage.getItem("course-preference")!==null ){
    setTaskIsWithModule(
      localStorage.getItem("course-preference") !== "taskOnly"
    );

    setIsMobile(window.innerWidth <= 768);

    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.push("/admin-portal/onboarding/sign-in");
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

        getCourseDetailById(
          Number(localStorage.getItem("courselibrary-course_id")) ||
            Number(localStorage.getItem("editCourseId")),
          response.user.user.token.token.userData.data[0].token
        ).then((res) => {
          console.log("ggggggg", res);
          localStorage.setItem(
            "course-group",
            res.data?.courses?.group?.replaceAll("?", ",")
          );
          localStorage.setItem("courseTitle", res.data.courses.title);
          localStorage.setItem(
            "course-duration",
            res.data.courses.course_duration
          );
          //     localStorage.setItem("course-duration", res.data.courses.course_duration)
          setCourseTitle(res.data.courses.title);
        });

        getAvailableTask(
          Number(localStorage.getItem("courselibrary-course_id")) ||
            Number(localStorage.getItem("editCourseId")),
          response.user.user.token.token.userData.data[0].token
        ).then((res) => {
          console.log("TASK AVAIL ", res);
          setAvailableTask(res.data.task);
          setPageReady(true);
        });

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

  const toggleCoursePageNCreateTaskPage = (state: boolean) => {
    console.log(state);
  };

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"course-library"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-courses"
        breadCrumbs={navMenuItem}
        title="Create Module - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          <div className={styles.frame}>
            <AdminTrialTopArea TextMessage={trialText} isMobile={isMobile} />
            {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
            <div className={styles.addTaskContainer}>
              <CreateModuleMainPage
                isMobile={isMobile}
                taskIsWithModule={taskIsWithModule}
                toggleCoursePageNCreateTaskPage={
                  toggleCoursePageNCreateTaskPage
                }
                pageIndex={pageIndex}
                setPageIndex={setPageIndex}
                userDetails={userDetailMain}
                availableTask={availableTask}
                updateDisplayedCourses={updateDisplayedCourses}
                setDisplayUpgradeModal={setDisplayUpgradeModal}
                setTrialText={setTrialText}
                courseTitle={courseTitle}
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

export default CreateModule;
