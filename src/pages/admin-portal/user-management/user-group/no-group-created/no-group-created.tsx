import { useEffect, useState } from "react";
import Router from "next/router";
import Image from "next/image";
// import Script from "next/script";
// import AllCoursesBackground from "@/admin/molecules/CourseManagerComponents/AllCoursesBackground";
import { getAllUsers, getSessionDetails } from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import styles from "./no-group-created.module.css";

function NoGroupCreated(): JSX.Element {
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
          () => {
            setPageReady(true);
          }
        );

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
        subNavigationPaneActiveItem="user-group"
        breadCrumbs={navMenuItem}
        title="No Group Created - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
          <div className={styles.frame}>
            <div className="w-full h-full flex flex-col px-2">
              <div className="h-[10%] flex items-center text-[#3C3C3C] text-[24px] font-bold">
                User Groups
              </div>

              <div className="w-full bg-white h-[80%] rounded-[8px] flex flex-col gap-y-[24px] justify-center items-center">
                <div className="w-full text-center">
                  <Image
                    src={"/icons/courseLibraryIcons/user-management/people.svg"}
                    width={96}
                    height={96}
                    alt=""
                  />
                </div>
                <div className="w-full text-[#3C3C3C] text-[32px] font-bold text-center">
                  No Group Yet
                </div>
                <div className="text-[24px] text-[#818181] text-center">
                  Please click on the button below to <br /> create one
                </div>

                <Button
                  variant="primaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  // disabled={showDiscardChanges}
                  onClick={() => {
                    Router.push(
                      "/admin-portal/user-management/user-group/create-user-group"
                    );
                  }}
                  id=""
                >
                  <img
                    src="/icons/plusWhite.svg"
                    width={16}
                    height={16}
                    alt=""
                  />
                  <p className="px-2 w-full">Create Group</p>
                </Button>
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

export default NoGroupCreated;
