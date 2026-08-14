import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
// import AllCoursesBackground from "@/admin/molecules/CourseManagerComponents/AllCoursesBackground";
import { getAllUsers, getSessionDetails } from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import ViewAndManagerUsers from "@/admin/molecules/UserManagementComponents/ViewAndManagerUsers";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import styles from "./all-users.module.css";

function CreateUser(): JSX.Element {
  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "User Management",
    "All User",
  ]);

  const [pageReady, setPageReady] = useState(false);
  const [userDetailMain, setUserDetailsMain] = useState<UserInterface>({
    name: "",
    tenant_id: 0,
    tenent: "",
    userToken: "",
    isMobile: false,
    breadCrumbs: navMenuItem,
    setBreadCrumb: setNavMenuItem,
  });

  const subNavigationItems: any = ["all-user", "user-group"];
  const [availableUsers, setAvailableUser] = useState([]);

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    localStorage.setItem("current-tab", "User Manager");
    localStorage.setItem("sub-nav", "all-user");

    setIsMobile(window.innerWidth <= 768);
    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace(
          {
            pathname: "/sign-in",
          },
          "/sign-in"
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

        getAllUsers(response.user.user.token.token.userData.data[0].token).then(
          (userResponse) => {
            console.log("userResponse", userResponse);
            setAvailableUser(userResponse.data.data);
            setPageReady(true);
          }
        );

        // setPageReady(true);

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
        activeNavigationPaneItem={"user-management"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="all-user"
        breadCrumbs={navMenuItem}
        title="User Management - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          <div className={styles.frame}>
            {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
            <ViewAndManagerUsers
              isMobile={isMobile}
              availableUsers={availableUsers}
              userDetail={userDetailMain}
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

export default CreateUser;
