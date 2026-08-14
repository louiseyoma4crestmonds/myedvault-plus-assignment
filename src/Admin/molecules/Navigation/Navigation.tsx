import { useEffect, useState } from "react";
import NavItemLink, { ItemLinkProps } from "@/admin/atoms/NavItemLink";
import CourseNavigation from "../CourseManagerComponents/CourseNavigation";
import { NavigationProp } from "./Navigation.types";
import styles from "./Navigation.module.css";

function Navigation(props: NavigationProp) {
  const {
    setOpen,
    setNavMenuItem,
    setCurrentTab,
    pageTitle,
    isMobile,
    displaySubNav,
    setDisplaySubNav,
    subNavItems,
  } = props;

  const closeSidebar = () => {
    setOpen?.(false);
  };

  const [tab1, setTab1] = useState(pageTitle === "Course Manager Page");
  const [tab2, setTab2] = useState(pageTitle === "User Management Page");
  const [tab3, setTab3] = useState(false);
  const [tab4, setTab4] = useState(false);

  const activateTab = (label: string) => {
    setTab1(label === "Course Manager");
    setTab2(label === "User Management");
    setTab3(label === "Video Library");
    setTab4(label === "Event Manager");
    if (!(label === "Course Manager")) {
      closeSidebar();
    }
  };

  useEffect(() => {
    activateTab(localStorage.getItem("current-tab") || "");
  }, []);

  const displayJourneyCallBack = (state: boolean) => {
    setDisplaySubNav(state);
  };

  const NavLinks = [
    {
      label: "Course Manager",
      setNavMenuItem,
      setCurrentTab,
      isActive: tab1,
      activateTab,
      page: "course-manager/create-course",
      displayJourneyCallBack,
      isMobile,
    },
    {
      label: "User Management",
      setNavMenuItem,
      setCurrentTab,
      isActive: tab2,
      activateTab,
      page: "user-management/create-user",
      displayJourneyCallBack,
      isMobile,
    },
    {
      label: "Video Library",
      setNavMenuItem,
      setCurrentTab,
      isActive: tab3,
      activateTab,
      page: "video-library",
      displayJourneyCallBack,
      isMobile,
    },
    {
      label: "Event Manager",
      setNavMenuItem,
      setCurrentTab,
      isActive: tab4,
      activateTab,
      page: "event-manager",
      displayJourneyCallBack,
      isMobile,
    },
  ];

  return (
    <aside className={styles.sidebarContainer}>
      <nav
        className={`phone:z-50 ${styles.sidebarPrimaryNav} 
          ${displaySubNav ? "phone:w-[55%]" : "phone:w-[75%]"}  phone:border-r
          `}
        id="navPanecypress"
      >
        <div className="mt-3 phone:mt-6">Authentication & Authorization </div>
        <div className="phone:mt-4 ">Knox</div>
        <div className={styles.sidebar_header} />

        <div className="mt-8 h-[80%]  w-full flex flex-col gap-2.5 phone:gap-1  ">
          <div className={styles.navItemTitle}>Features</div>
          {NavLinks.length > 0 &&
            NavLinks.map((item: ItemLinkProps) => (
              <NavItemLink {...item} key={item.label} />
            ))}
        </div>
      </nav>
      {isMobile && displaySubNav && (
        <div className={`h-screen bg-white phone:w-[40%]`}>
          <CourseNavigation
            pageTitle={pageTitle}
            isMobile={isMobile}
            subNavItems={subNavItems}
          />
        </div>
      )}
      {isMobile && (
        <div className="w-[10%] pt-10 pl-2 phone:h-screen ">
          <span
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            onClick={() => {
              closeSidebar();
            }}
          >
            <img
              src="/icons/close-circle2.svg"
              alt="close button"
              className="w-6 h-6 cursor-pointer"
            />
          </span>
        </div>
      )}
    </aside>
  );
}

export default Navigation;
