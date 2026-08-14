import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import dynamic from "next/dynamic";
import {
  getAllUserGroup,
  getAllUsers,
  getSessionDetails,
} from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import CreateUserGroupModal from "@/admin/molecules/CourseManagerComponents/CreateUserGroupModal";
import styles from "./create-user-group.module.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function CreateUserGroup(): JSX.Element {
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
  const [userGroupAvailable, setUserGroupAvailable] = useState([]);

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
            // setAvailableUser(userResponse.data.data);
            getAllUserGroup(
              response.user.user.token.token.userData.data[0].token
            ).then((res) => {
              setUserGroupAvailable(res.data.groups);
              setPageReady(true);
            });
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

  const postGroupCreation = () => {
    Router.push("/admin-portal/user-management/user-group/usergroup-list");
  };

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"user-management"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="user-group"
        breadCrumbs={navMenuItem}
        title="Create User Group - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          <div className={styles.frame}>
            {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
            <div className="w-full h-full flex flex-col px-8">
              <div className="h-[10%] flex items-center text-[#3C3C3C] text-[24px] font-bold">
                User Groups
              </div>
              <div className="w-full bg-white h-[80%] rounded-[8px] flex flex-col gap-y-[24px] justify-center items-center">
                <CreateUserGroupModal
                  ReactQuill={ReactQuill}
                  isMobile={isMobile}
                  token={userDetailMain.userToken}
                  availableGroup={userGroupAvailable}
                  mode={"New"}
                  target={"page"}
                  setDisplayModal={() => {}}
                  callBack={postGroupCreation}
                />
              </div>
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

export default CreateUserGroup;
