import { useState, useEffect } from "react";
import Router from "next/router";
import Script from "next/script";
import Head from "next/head";
import { useSession } from "next-auth/react";
import UserProfileMenu from "src/Candidate/molecules/UserProfileMenu";
import PortalSwitch from "src/Candidate/molecules/PortalSwitch";
import { getProfileData, getUserByEmail } from "src/pages/api/user";
import CloseNavigationPane from "src/SharedComponents/atoms/CloseNavigationPane";
import { tawkLink } from "src/services/connection";
import AdminTrialTopArea from "@/admin/atoms/AdminTrialTopArea";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import { NavigationProp } from "./Navigation.types";

// import styles from "./Navigation.module.css";

// import AdminMenuBar from "@/admin/atoms/AdminMenuBar";

function Navigation(props: NavigationProp) {
  const { status, data: session } = useSession();
  const [trialFeature, setTrialFeature] = useState<any>();
  const [tenantName, setTenantName] = useState<string>("");
  const [profileName, setProfileName] = useState<string>("");

  const [displayTrialModal, setDisplayTrialModal] = useState(false);

  const sessionUser: any =
    session?.user.user.token.token.userData?.data?.[0]?.user;
  const sessionToken: string = session?.user.user.token.token.userToken ?? "";
  const sessionEmail: string = session?.user.user.token.token.email ?? "";

  const isRootAccount: boolean = sessionUser?.is_root_account ?? false;
  const isTenantAdmin: boolean = sessionUser?.is_tenant_admin ?? false;

  const sessionFirstName: string =
    session?.user.user.token.token.firstName ?? sessionUser?.first_name ?? "";
  const sessionLastName: string =
    session?.user.user.token.token.lastName ?? sessionUser?.last_name ?? "";

  const usersName: string =
    profileName ||
    (sessionFirstName && sessionLastName
      ? `${sessionFirstName} ${sessionLastName.trim().split(" ")[0][0]}`
      : sessionFirstName);

  const sessionTenantName: string =
    sessionUser?.tenant_name ?? sessionUser?.tenant ?? "";

  useEffect(() => {
    // if (window.Tawk_API) {
    //   window.Tawk_API.hideWidget();
    // }
    if (sessionTenantName) {
      setTenantName(sessionTenantName);
    }
    const needsTenantName = !sessionTenantName;
    const needsProfileName = !sessionFirstName || !sessionLastName;
    if (!needsTenantName && !needsProfileName) return;
    if (status !== "authenticated" || !sessionToken || !sessionEmail) return;
    getProfileData(sessionToken, sessionEmail).then((response: any) => {
      const data = response?.data?.data;
      if (!data) return;
      if (needsTenantName && data.tenant_name) setTenantName(data.tenant_name);
      if (needsProfileName && data.first_name) {
        const computedName =
          data.first_name && data.last_name
            ? `${data.first_name} ${data.last_name.trim().split(" ")[0][0]}`
            : data.first_name;
        setProfileName(computedName);
      }
    });
  }, [
    status,
    sessionToken,
    sessionEmail,
    sessionTenantName,
    sessionFirstName,
    sessionLastName,
  ]);

  const [showFlex, setShowFlex] = useState(true);

  useEffect(() => {
    if (window.Tawk_API) {
      window.Tawk_API.showWidget();
    }

    if (Router.route.startsWith("/admin-portal/course-manager")) {
      setShowFlex(false);
    }
    if (Router.route.startsWith("/admin-portal/course-library")) {
      setShowFlex(false);
    }
    if (Router.route.startsWith("/admin-portal/user-management")) {
      setTrialFeature(
        <span>
          You are on a Starter Plan, you can only create{" "}
          <span className="font-bold">TEN (10)</span> Users
        </span>
      );
    }
    if (Router.route.startsWith("/admin-portal/video-library")) {
      setTrialFeature(
        <span>
          You are on a Starter Plan, you can only create{" "}
          <span className="font-bold">SIX (6)</span> Videos
        </span>
      );
    }
    if (Router.route.startsWith("/admin-portal/events")) {
      setTrialFeature(
        <span>
          You are on a Starter Plan, you can only create{" "}
          <span className="font-bold">ONE (1)</span> Open Event
        </span>
      );
    }

    if (Router.route.startsWith("/admin-portal/course-manager/task-list")) {
      setShowFlex(false);
    }
    // if (Router.route.startsWith("/admin-portal/course-library/task-list")) {
    //   setShowFlex(false);
    // }
    if (Router.route.startsWith("/admin-portal/video-library/category")) {
      setTrialFeature(
        <span>
          You are on a Starter Plan, you can only create{" "}
          <span className="font-bold">Two (2)</span> Categories
        </span>
      );
    }
    if (Router.route.startsWith("/admin-portal/events/host")) {
      setTrialFeature(
        <span>
          You are on a Starter Plan, you can only create{" "}
          <span className="font-bold">TWO (2)</span> Hosts
        </span>
      );
    }
    if (Router.route.startsWith("/admin-portal/events/create-host")) {
      setTrialFeature(
        <span>
          You are on a Starter Plan, you can only create{" "}
          <span className="font-bold">TWO (2)</span> Hosts
        </span>
      );
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/");
      console.log(getUserByEmail);
    }
    if (
      status === "authenticated" &&
      isTenantAdmin === false &&
      isRootAccount === false
    ) {
      Router.replace({
        pathname: "/candidate/course-library/my-courses/all-courses",
      });
    }
  }, [status, isTenantAdmin, isRootAccount]);

  const mainNavigationPaneItems = [
    "course-library",
    "user-management",
    "video-library",
    "events",
  ];

  const othersNavigationPaneItems = ["settings"];

  const {
    activeNavigationPaneItem,
    subNavigationPaneItems,
    subNavigationPaneActiveItem,
    breadCrumbs,
    children,
    title,
  } = props;

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const [showMainNavigationPane, setShowMainNavigationPane] =
    useState<boolean>(false);

  if (
    (status === "authenticated" && isRootAccount) ||
    (status === "authenticated" && isTenantAdmin)
  ) {
    return (
      <>
        <Head>
          <title>{title} | Myedvault</title>
          <meta
            name="description"
            content="MyEdvault is an all-in-one SaaS training platform for hosting online courses and e-learning services. Simplify training with one integrated solution"
          />
          <meta
            name="keywords"
            content="SaaS training platform, MyEdvault,online training, schools, e-learning, online courses, manage courses, track learning progress, learning"
          />
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <Script
          strategy="lazyOnload"
          //  strategy="afterInteractive"
          // strategy="beforeInteractive"
          //   src="https://embed.tawk.to/6877fdff3606072bf84a2cf9/1j0abgbbv"
          src={tawkLink}
        />

        <div className="w-full h-screen overflow-hidden select-none">
          <div className="phone:hidden tablet:visible desktop:visible laptop:visible w-full h-screen overflow-hidden">
            <div className="w-full h-screen ">
              <div className="px-4 border-b  pb-1 flex justify-between">
                <div className="h-20 flex items-center font-bold text-2xl capitalize">
                  {tenantName} Administration
                </div>
                <div className="self-center flex gap-x-4">
                  <UserProfileMenu
                    name={usersName}
                    jobRole=""
                    usedOnAdminPortal
                  />
                  <div className="self-center h-full">
                    <svg
                      width="2"
                      height="24"
                      viewBox="0 0 2 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M1 0V24" stroke="#C2C2C2" />
                    </svg>
                  </div>
                  <div>
                    <PortalSwitch usedOnAdminPortal />
                  </div>
                </div>
              </div>
              <div className="flex h-[calc(100vh-90px)]">
                <div className="w-2/12 border flex flex-col  h-[100vh] ">
                  <div className="h-full pt-1 flex flex-col justify-between ">
                    <div className="font-bold mb-4">Features</div>
                    <div className="space-y-2 font-medium w-full h-full overflow-y-auto">
                      {mainNavigationPaneItems?.map((navigationItem) => (
                        <div
                          id={navigationItem}
                          tabIndex={0}
                          role="button"
                          onKeyDown={() => {
                            Router.replace({
                              pathname: `/admin-portal/${navigationItem}`,
                            });
                          }}
                          onClick={() => {
                            if (navigationItem === "course-library") {
                              Router.replace({
                                pathname: `/admin-portal/${navigationItem}/all-courses`,
                              });
                            } else {
                              Router.replace({
                                pathname: `/admin-portal/${navigationItem}`,
                              });
                            }
                          }}
                          className={
                            activeNavigationPaneItem.toLowerCase() ===
                            navigationItem.toLocaleLowerCase()
                              ? "bg-[#EDEEFC] p-2 text-blue500 capitalize border-r border-r-2 border-r-blue500"
                              : "p-2 capitalize"
                          }
                        >
                          {navigationItem.split("-")[0]}{" "}
                          {navigationItem.split("-")[1]}
                        </div>
                      ))}
                    </div>

                    {/*

                  {session?.user.user.token.token.userData.data[0].user
                    .is_trial_account && (
                    <div
                      className="w-full bg-[#EDEEFC]  rounded-lg p-4 mb-4 "
                      id="nav-trial-component"
                    >
                      <div className="w-full flex justify-center">
                        <img src="/icons/image-6.svg" alt="ef" />
                      </div>
                      <div className="w-full text-[16px] font-bold text-center">
                        Upgrade to Premium for Full Access
                      </div>
                      <div className="w-full text-[12px] text-center">
                        Get Unlimited seamless access to all features an scale
                        better.
                      </div>

                      <div className="w-full text-center mt-4">
                        <Button
                          variant="primaryPrimaryTwo500"
                          width={"normal"}
                          onClick={() => {
                            setDisplayTrialModal(true);
                          }}
                        >
                          Upgrade to Premium
                        </Button>
                      </div>
                    </div>
                  )}
                    */}
                    <hr />
                    <div className="py-12 space-y-2 font-medium w-full h-full overflow-y-auto">
                      <div className="font-bold ">Others</div>
                      {othersNavigationPaneItems?.map((navigationItem) => (
                        <div
                          id={navigationItem}
                          tabIndex={0}
                          role="button"
                          onKeyDown={() => {
                            Router.replace({
                              pathname: `/admin-portal/${navigationItem}`,
                            });
                          }}
                          onClick={() => {
                            Router.replace({
                              pathname: `/admin-portal/${navigationItem}`,
                            });
                          }}
                          className={
                            activeNavigationPaneItem.toLowerCase() ===
                            navigationItem.toLocaleLowerCase()
                              ? "bg-[#EDEEFC] p-2 text-blue500 capitalize border-r border-r-2 border-r-blue500"
                              : "p-2 capitalize"
                          }
                        >
                          {navigationItem.split("-")[0]}{" "}
                          {navigationItem.split("-")[1]}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="h-full w-10/12">
                  <div className="flex gap-x-1  capitalize text-xs font-medium border-b text-white900 px-4 py-4 ">
                    {breadCrumbs?.map((breadCrumb, index) => (
                      <div className="flex gap-x-1">
                        <div className="self-center">{breadCrumb}</div>
                        {breadCrumbs.length === index + 1 ? null : (
                          <div className="self-center">
                            <svg
                              width="6"
                              height="8"
                              viewBox="0 0 6 8"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M0.834449 7.76554C0.684472 7.61551 0.60022 7.41207 0.60022 7.19994C0.60022 6.9878 0.684472 6.78436 0.834449 6.63434L3.46885 3.99994L0.834449 1.36554C0.688723 1.21465 0.608087 1.01257 0.609909 0.802814C0.611732 0.593057 0.695868 0.392407 0.844194 0.24408C0.992521 0.095754 1.19317 0.0116186 1.40293 0.00979587C1.61269 0.00797313 1.81477 0.088609 1.96565 0.234335L5.16565 3.43434C5.31563 3.58436 5.39988 3.7878 5.39988 3.99994C5.39988 4.21207 5.31563 4.41551 5.16565 4.56554L1.96565 7.76554C1.81563 7.91551 1.61218 7.99976 1.40005 7.99976C1.18792 7.99976 0.984471 7.91551 0.834449 7.76554Z"
                                fill="#979797"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="w-full h-[calc(100vh-135px)] flex">
                    <div className="w-3/12">
                      {subNavigationPaneItems?.map((subNavigationPaneItem) => (
                        <div
                          className={
                            subNavigationPaneActiveItem?.toLowerCase() ===
                            subNavigationPaneItem?.toLowerCase()
                              ? "w-full  bg-[#EDEEFC]  border-r-2 text-blue500 capitalize"
                              : "capitalize border-b"
                          }
                        >
                          <div
                            id={`${subNavigationPaneItem}-identity`}
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {
                              Router.replace({
                                pathname: `/admin-portal/${activeNavigationPaneItem}/${subNavigationPaneItem}`,
                              });
                            }}
                            onClick={() => {
                              if (subNavigationPaneItem === "all-courses") {
                                localStorage.setItem(
                                  "currentAction",
                                  "restart"
                                );
                              }

                              Router.replace({
                                pathname: `/admin-portal/${activeNavigationPaneItem}/${subNavigationPaneItem}`,
                              });
                            }}
                            className={
                              subNavigationPaneActiveItem?.toLowerCase() ===
                              subNavigationPaneItem?.toLowerCase()
                                ? "p-3 bg-[#EDEEFC] border-r-2 border-r-blue500 font-medium p-2 border  text-blue500 capitalize"
                                : "p-3 capitalize"
                            }
                          >
                            {subNavigationPaneItem.replace(/-/g, " ")}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="w-full bg-white200 overflow-y-auto overflow-x-hidden">
                      {displayTrialModal && (
                        <TrialAccountUpgradeModal
                          closeButton={setDisplayTrialModal}
                          isMobile={isMobile}
                        />
                      )}

                      <div className="">
                        <div
                          className={
                            Router.route.startsWith(
                              "/admin-portal/settings/billing-&-subscription"
                            )
                              ? "hidden"
                              : ""
                          }
                        >
                          {showFlex && (
                            <AdminTrialTopArea
                              isMobile={isMobile}
                              TextMessage={trialFeature}
                            />
                          )}
                        </div>
                        <div>{children}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="phone:visible  tablet:hidden desktop:hidden  laptop:hidden plasma:hidden overflow-hidden">
            {showMainNavigationPane ? (
              <div className="h-screen w-full absolute text-xs">
                <div className="flex bg-white ">
                  <div className="w-7/12 h-screen  ">
                    <div className="  py-4 h-auto ">
                      <div className="px-2 font-bold">Features</div>
                      <div className="font-medium w-full">
                        {mainNavigationPaneItems?.map((navigationItem) => (
                          <div
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {
                              Router.replace({
                                pathname: `/admin-portal/${navigationItem}`,
                              });
                            }}
                            onClick={() => {
                              if (
                                navigationItem
                                  .toLocaleLowerCase()
                                  .replaceAll("-", "") === "courselibrary"
                              ) {
                                Router.replace({
                                  pathname: `/admin-portal/${navigationItem}/all-courses`,
                                });
                              } else {
                                Router.replace({
                                  pathname: `/admin-portal/${navigationItem}`,
                                });
                              }

                              // Router.replace({
                              //   pathname: `/admin-portal/${navigationItem}`,
                              // });
                            }}
                            className={
                              activeNavigationPaneItem.toLowerCase() ===
                              navigationItem.toLocaleLowerCase()
                                ? "bg-blue50 p-2 text-blue500 capitalize  border-r border-r-2 border-r-blue500"
                                : "capitalize p-2"
                            }
                          >
                            {navigationItem.split("-")[0]}{" "}
                            {navigationItem.split("-")[1]}
                          </div>
                        ))}
                      </div>
                      <hr className="mt-8" />
                      <div className="py-12 space-y-2 font-medium w-full h-full overflow-y-auto">
                        <div className="font-bold px-2">Others</div>
                        {othersNavigationPaneItems?.map((navigationItem) => (
                          <div
                            id={navigationItem}
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {
                              Router.replace({
                                pathname: `/admin-portal/${navigationItem}`,
                              });
                            }}
                            onClick={() => {
                              Router.replace({
                                pathname: `/admin-portal/${navigationItem}`,
                              });
                            }}
                            className={
                              activeNavigationPaneItem.toLowerCase() ===
                              navigationItem.toLocaleLowerCase()
                                ? "bg-blue50 p-2 text-blue500 capitalize  border-r border-r-2 border-r-blue500"
                                : "p-2 capitalize"
                            }
                          >
                            {navigationItem.split("-")[0]}{" "}
                            {navigationItem.split("-")[1]}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={"w-4/12 border border-l pt-10"}>
                    {subNavigationPaneItems.length > 0 ? (
                      <div>
                        {subNavigationPaneItems?.map(
                          (subNavigationPaneItem) => (
                            <div className=" ">
                              <div
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {
                                  Router.replace({
                                    pathname: `/admin-portal/${activeNavigationPaneItem}/${subNavigationPaneItem}`,
                                  });
                                }}
                                onClick={() => {
                                  Router.replace({
                                    pathname: `/admin-portal/${activeNavigationPaneItem}/${subNavigationPaneItem}`,
                                  });
                                }}
                                className={
                                  subNavigationPaneActiveItem?.toLowerCase() ===
                                  subNavigationPaneItem?.toLowerCase()
                                    ? "p-3 bg-blue50 text-blue500 capitalize  border-r border-r-2 border-r-blue500"
                                    : "p-3 capitalize"
                                }
                              >
                                {subNavigationPaneItem.replace(/-/g, " ")}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    ) : null}
                  </div>
                  <div
                    className={
                      subNavigationPaneItems?.length > 0
                        ? "w-1/12 bg-black opacity-80"
                        : "w-1/12 bg-black opacity-80"
                    }
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setShowMainNavigationPane(false);
                    }}
                    onClick={() => {
                      setShowMainNavigationPane(false);
                    }}
                  >
                    <div className="w-full pt-12 flex place-content-center">
                      <CloseNavigationPane />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full h-full ">
                <div className="px-4 border-b pb-1">
                  <div className="font-bold text-2xl py-6 capitalize">
                    {tenantName} Administration
                  </div>
                  <div className="w-full flex justify-between ">
                    <div
                      className="self-center"
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {
                        setShowMainNavigationPane(true);
                      }}
                      onClick={() => {
                        setShowMainNavigationPane(true);
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M21 7.75H3C2.59 7.75 2.25 7.41 2.25 7C2.25 6.59 2.59 6.25 3 6.25H21C21.41 6.25 21.75 6.59 21.75 7C21.75 7.41 21.41 7.75 21 7.75Z"
                          fill="#292D32"
                        />
                        <path
                          d="M21 12.75H3C2.59 12.75 2.25 12.41 2.25 12C2.25 11.59 2.59 11.25 3 11.25H21C21.41 11.25 21.75 11.59 21.75 12C21.75 12.41 21.41 12.75 21 12.75Z"
                          fill="#292D32"
                        />
                        <path
                          d="M21 17.75H3C2.59 17.75 2.25 17.41 2.25 17C2.25 16.59 2.59 16.25 3 16.25H21C21.41 16.25 21.75 16.59 21.75 17C21.75 17.41 21.41 17.75 21 17.75Z"
                          fill="#292D32"
                        />
                      </svg>
                    </div>
                    <div className="self-center">
                      <UserProfileMenu
                        name={usersName}
                        jobRole=""
                        usedOnAdminPortal
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-x-1 capitalize text-xs font-medium text-white900 px-4 py-4 tablet:hidden desktop:hidden laptop:hidden ">
                  {breadCrumbs?.map((breadCrumb, index) => (
                    <div className="flex gap-x-1 ">
                      <div className="self-center whitespace-nowrap">
                        {breadCrumb}
                      </div>
                      {breadCrumbs.length === index + 1 ? null : (
                        <div className="self-center">
                          <svg
                            width="6"
                            height="8"
                            viewBox="0 0 6 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M0.834449 7.76554C0.684472 7.61551 0.60022 7.41207 0.60022 7.19994C0.60022 6.9878 0.684472 6.78436 0.834449 6.63434L3.46885 3.99994L0.834449 1.36554C0.688723 1.21465 0.608087 1.01257 0.609909 0.802814C0.611732 0.593057 0.695868 0.392407 0.844194 0.24408C0.992521 0.095754 1.19317 0.0116186 1.40293 0.00979587C1.61269 0.00797313 1.81477 0.088609 1.96565 0.234335L5.16565 3.43434C5.31563 3.58436 5.39988 3.7878 5.39988 3.99994C5.39988 4.21207 5.31563 4.41551 5.16565 4.56554L1.96565 7.76554C1.81563 7.91551 1.61218 7.99976 1.40005 7.99976C1.18792 7.99976 0.984471 7.91551 0.834449 7.76554Z"
                              fill="#979797"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="">
                    <div
                      className={
                        Router.route.startsWith(
                          "/admin-portal/settings/billing-&-subscription"
                        )
                          ? "hidden"
                          : ""
                      }
                    >
                      {showFlex && (
                        <AdminTrialTopArea
                          TextMessage={trialFeature}
                          isMobile={isMobile}
                        />
                      )}
                    </div>
                    <div className="bg-white200 h-full px-2 phone:overflow-x-hidden py-4 overflow-y-scroll no-scrollbar">
                      {children}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }
  return <div />;
}

export default Navigation;
