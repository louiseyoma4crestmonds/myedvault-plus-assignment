import Router, { useRouter } from "next/router";
import { useEffect, useState } from "react";
import classNames from "classnames";
import Link from "next/link";
import DashboardIcon from "src/Candidate/atoms/Icons/Dashboard";
import MyNotesIcon from "src/Candidate/atoms/Icons/MyNotes";
// import MobileNavItem from "@/atoms/MobileNavItem";
import LeaderboardIcon from "src/Candidate/atoms/Icons/Leaderboard";
import AcheivementsIcon from "src/Candidate/atoms/Icons/Achievements";
import VideolibraryIcon from "src/Candidate/atoms/Icons/Videolibrary";
import LearningJourneyIcon from "src/Candidate/atoms/Icons/LearningJourney";
import ContactUsIcon from "src/Candidate/atoms/Icons/Contactus";
import MatrixIcon from "src/Candidate/atoms/Icons/MatrixIcon";
import ActiveDashboardIcon from "../Icons/ActiveDashboardIcon";
import AgileWorkbookIcon from "../Icons/AgileWorkbookIcon";
// import NavigationNotification from "../NavigationNotification";
// import WorkbookIcon from "@/atoms/Icons/WorkbookIcon";

import { ItemLinkProps } from "./NavItemLink.types";

import styles from "./NavItemLink.module.css";
import ActiveNotesIcon from "../Icons/ActiveNotesIcon";
import ActiveLeaderboardIcon from "../Icons/ActiveLeaderboardIcon";
import ActiveAchievementIcon from "../Icons/ActiveAchievementIcon";
import ActiveVideolibraryIcon from "../Icons/ActiveVideolibraryIcon";
import ActiveContactusIcon from "../Icons/ActiveContactusIcon";
import ActiveAgileworkbookIcon from "../Icons/ActiveAgileworkbook";
import ActiveLearningjourneyIcon from "../Icons/ActiveLearningjourneyIcon";
import NavigationNotification from "../NavigationNotification";
import ActiveEventsIcon from "../Icons/ActiveEventsIcon";
import EventsIcon from "../Icons/EventsIcon";
import AssignmentsIcon from "../Icons/EventsIcon";
import ActiveAssignmentsIcon from "../Icons/ActiveEventsIcon";

function NavItemLink(props: ItemLinkProps) {
  const {
    label,
    href,
    userToken,
    hasDropDown,
    isMobile,
    subNavItems,
    externalSite,
    showNotification,
    displayAchievementNotification1,
    imageElement,
    userGroup,
  } = props;
  const router = useRouter();
  const [displayDropDown, setDisplayDropDown] = useState(
    router.pathname.includes("learning")
  );
  const [rotateValue, setRotateValue] = useState(
    router.pathname.includes("learning") ? "rotate-0" : "-rotate-180"
  );

  // console.log("nav items.......",subNavItems)

  // console.log("testing router pathname",router.pathname)
  // console.log("testing href",href)

  const isActive = router.pathname === href;
  const [activeNavTab, setActiveNavTab] = useState(false);
  const [activeNavTabRoute, setActiveNavTabRoute] = useState("");

  const linkClassName = classNames({
    [styles.navLink]: true,
    [styles.navLinkActive]: activeNavTab,
    [styles.navLinkActive]: isActive,
  });

  const toggleDropDown = () => {
    // console.log("subNavItems",subNavItems)
    //  if(subNavItems[0].length <1){
    Router.push(
      {
        pathname: "/candidate/learningJourney",
      },
      "/candidate/learningJourney"
    );
    //   }
    if (displayDropDown === false) {
      setRotateValue("transform transition duration-300 ease-in-out rotate-0 ");
    } else {
      setRotateValue(
        "transform transition duration-300 ease-in-out -rotate-180 "
      );
    }
    setDisplayDropDown(!displayDropDown);
  };

  const loadPage = (
    courseId: number,
    courseTitle: string,
    courseId2: number
  ) => {
    localStorage.setItem("candidate-courseId", `${courseId}`);
    localStorage.setItem("courseId", `${courseId2}`);
    localStorage.setItem("courseTitle", `${courseTitle}`);
    if (router.pathname.includes("learning")) {
      window.location.reload();
    } else {
      Router.push(
        {
          pathname: "/candidate/learningJourney",
          query: {
            courseId,
            courseTitle,
          },
        },
        "/candidate/learningJourney"
      );
    }
  };

  useEffect(() => {
    if (router.pathname.includes("video-hub")) {
      setActiveNavTab(true);
      setActiveNavTabRoute("video-hub");
    }

    if (router.pathname.includes("events")) {
      setActiveNavTab(true);
      setActiveNavTabRoute("events");
    }
  }, []);

  return (
    <div
      id={`${label}`}
      className={
        userGroup !== "STAGE_TWO" &&
        (label === "Agile Workbook" || label === "Agile Maturity Matrix")
          ? "hidden"
          : styles.navFrame
      }
    >
      <input
        type="hidden"
        value={subNavItems !== undefined ? subNavItems[0]?.length : 0}
        id="nav-course-length"
      />

      {externalSite !== undefined && externalSite === true ? (
        <div
          className={linkClassName}
          onKeyDown={() => {}}
          role="button"
          tabIndex={0}
          id={`navItem${label.replaceAll(" ", "")}`}
          onClick={() => {
            if (
              label === "Agile Workbook" ||
              label === "Agile Maturity Matrix"
            ) {
              router.replace({
                pathname: href,
                query: {
                  page: userToken,
                },
              });
            } else {
              router.push({
                pathname: href,
                query: {
                  page: userToken,
                },
              });
            }
          }}
        >
          {label === "Dashboard" ? (
            isActive ? (
              <ActiveDashboardIcon />
            ) : (
              <DashboardIcon />
            )
          ) : label === "My Courses" ? (
            isActive ? (
              <ActiveLearningjourneyIcon />
            ) : (
              <LearningJourneyIcon />
            )
          ) : label === "My Notes" ? (
            isActive ? (
              <ActiveNotesIcon />
            ) : (
              <MyNotesIcon />
            )
          ) : label === "Leaderboard" ? (
            isActive ? (
              <ActiveLeaderboardIcon />
            ) : (
              <LeaderboardIcon />
            )
          ) : label === "Achievements" ? (
            isActive ? (
              <ActiveAchievementIcon />
            ) : (
              <AcheivementsIcon />
            )
          ) : router.pathname.includes("/candidate/video-play/[videoId]") &&
            label !== "Events" ? (
            <ActiveVideolibraryIcon />
          ) : label === "Video Library" ? (
            isActive || activeNavTab ? (
              <ActiveVideolibraryIcon />
            ) : (
              <VideolibraryIcon />
            )
          ) : label === "Events" ? (
            isActive || activeNavTab ? (
              <ActiveEventsIcon />
            ) : (
              <EventsIcon />
            )
          ) : label === "Assignments" ? (
            isActive || activeNavTab ? (
              <ActiveAssignmentsIcon />
            ) : (
              <AssignmentsIcon />
            )
          )
           : label === "Contact Us" ? (
            isActive ? (
              <ActiveContactusIcon />
            ) : (
              <ContactUsIcon />
            )
          ) : label === "Agile Workbook" && userGroup === "STAGE_TWO" ? (
            isActive ? (
              <ActiveAgileworkbookIcon />
            ) : (
              <AgileWorkbookIcon />
            )
          ) : label === "Agile Maturity Matrix" && userGroup === "STAGE_TWO" ? (
            <MatrixIcon />
          ) : null}

          {label === "Agile Workbook" || label === "Agile Maturity Matrix" ? (
            userGroup === "STAGE_TWO" ? (
              <span
                className={`flex flex-row items-center ${styles.navLinkText}`}
              >
                {label}
              </span>
            ) : null
          ) : (
            <span
              className={`flex flex-row items-center ${styles.navLinkText}`}
            >
              {label}
            </span>
          )}

          {showNotification === true &&
          localStorage.getItem("pendingDownload") === "pending" &&
          displayAchievementNotification1 === true ? (
            <NavigationNotification />
          ) : null}
        </div>
      ) : hasDropDown === undefined ? (
        <Link href={href}>
          <a
            className={
              router.pathname.includes(label.split(" ")[0].toLowerCase())
                ? `${styles.navLinkActive} ${styles.navLink}`
                : linkClassName
            }
            id={`navItem${label.replaceAll(" ", "")}`}
          >
            {label === "Dashboard" ? (
              isActive ? (
                <ActiveDashboardIcon />
              ) : (
                <DashboardIcon />
              )
            ) : label === "My Courses" ? (
              isActive ? (
                <ActiveLearningjourneyIcon />
              ) : (
                <LearningJourneyIcon />
              )
            ) : label === "My Notes" ? (
              isActive ? (
                <ActiveNotesIcon />
              ) : (
                <MyNotesIcon />
              )
            ) : label === "Leaderboard" ? (
              isActive ? (
                <ActiveLeaderboardIcon />
              ) : (
                <LeaderboardIcon />
              )
            ) : label === "Achievements" ? (
              isActive ? (
                <ActiveAchievementIcon />
              ) : (
                <AcheivementsIcon />
              )
            ) : router.pathname.includes("/candidate/video-play/[videoId]") &&
              label !== "Events" ? (
              <ActiveVideolibraryIcon />
            ) : label === "Video Library" ? (
              isActive ||
              (activeNavTab && activeNavTabRoute === "video-hub") ? (
                <ActiveVideolibraryIcon />
              ) : (
                <VideolibraryIcon />
              )
            ) : label === "Events" ? (
              isActive || (activeNavTab && activeNavTabRoute === "events") ? (
                <ActiveEventsIcon />
              ) : (
                <EventsIcon />
              )
            ) : label === "Assignments" ? (
              isActive || (activeNavTab && activeNavTabRoute === "assignments") ? (
                <ActiveEventsIcon />
              ) : (
                <EventsIcon />
              )
            
            ) : label === "Contact Us" ? (
              isActive ? (
                <ActiveContactusIcon />
              ) : (
                <ContactUsIcon />
              )
            ) : label === "Agile Workbook" && userGroup === "STAGE_TWO" ? (
              isActive ? (
                <ActiveAgileworkbookIcon />
              ) : (
                <AgileWorkbookIcon />
              )
            ) : label === "Agile Maturity Matrix" &&
              userGroup === "STAGE_TWO" ? (
              <MatrixIcon />
            ) : null}

            {label === "Agile Workbook" || label === "Agile Maturity Matrix" ? (
              userGroup === "STAGE_TWO" ? (
                <span className={styles.navLinkText}>{label}</span>
              ) : null
            ) : (
              <span className={styles.navLinkText}>{label}</span>
            )}

            {showNotification === true &&
            localStorage.getItem("pendingDownload") === "pending" &&
            displayAchievementNotification1 === true ? (
              <NavigationNotification />
            ) : null}
          </a>
        </Link>
      ) : isMobile === true ? (
        <div
          className={linkClassName}
          onKeyDown={() => {}}
          role="button"
          tabIndex={0}
          id={`navItem${label.replaceAll(" ", "")}`}
          onClick={() => {
            if (label === "My Courses") {
              toggleDropDown();
            } else {
              Router.push(
                {
                  pathname: "/learningJourney",
                },
                "/learningJourney"
              );
            }
          }}
        >
          {label === "Dashboard" ? (
            isActive ? (
              <ActiveDashboardIcon />
            ) : (
              <DashboardIcon />
            )
          ) : label === "My Courses" ? (
            isActive ? (
              <ActiveLearningjourneyIcon />
            ) : (
              <LearningJourneyIcon />
            )
          ) : label === "My Notes" ? (
            isActive ? (
              <ActiveNotesIcon />
            ) : (
              <MyNotesIcon />
            )
          ) : label === "Leaderboard" ? (
            isActive ? (
              <ActiveLeaderboardIcon />
            ) : (
              <LeaderboardIcon />
            )
          ) : label === "Assignments" ? (
            isActive ? (
              <ActiveAchievementIcon />
            ) : (
              <AcheivementsIcon />
            )
          ) : label === "Video Library" ? (
            isActive || (activeNavTab && activeNavTabRoute === "video-hub") ? (
              <ActiveVideolibraryIcon />
            ) : (
              <VideolibraryIcon />
            )
          ) : label === "Events" ? (
            isActive || (activeNavTab && activeNavTabRoute === "events") ? (
              <ActiveEventsIcon />
            ) : (
              <EventsIcon />
            )
          ) : label === "Contact Us" ? (
            isActive ? (
              <ActiveContactusIcon />
            ) : (
              <ContactUsIcon />
            )
          ) : label === "Agile Workbook" && userGroup === "STAGE_TWO" ? (
            isActive ? (
              <ActiveAgileworkbookIcon />
            ) : (
              <AgileWorkbookIcon />
            )
          ) : label === "Agile Maturity Matrix" && userGroup === "STAGE_TWO" ? (
            <MatrixIcon />
          ) : null}

          {label === "Agile Workbook" || label === "Agile Maturity Matrix" ? (
            userGroup === "STAGE_TWO" ? (
              <span
                className={`flex flex-row items-center ${styles.navLinkText}`}
              >
                {label}
              </span>
            ) : null
          ) : (
            <div
              className={`flex ${
                label === "My Courses" ? "w-full justify-between " : " "
              } flex-row items-center ${styles.navLinkText}`}
              id="course-manager-navbutton"
            >
              <span>{label}</span>
              <span>
                {label === "My Courses" ? (
                  <span className="">
                    {isActive ? (
                      <img
                        src="/icons/white-arrow.svg"
                        alt="arrowUp"
                        className={`w-5 h-5 ml-6  ${rotateValue}`}
                      />
                    ) : (
                      <img
                        src="/icons/arrowUp.png"
                        alt="arrowUp"
                        className={`w-5 h-4 ml-6  ${rotateValue}`}
                      />
                    )}
                  </span>
                ) : null}
              </span>
            </div>
          )}

          {showNotification === true &&
          localStorage.getItem("pendingDownload") === "pending" &&
          displayAchievementNotification1 === true ? (
            <NavigationNotification />
          ) : null}
        </div>
      ) : (
        <div
          className={linkClassName}
          onKeyDown={() => {}}
          role="button"
          tabIndex={0}
          id={`navItem${label.replaceAll(" ", "")}`}
          onClick={() => {
            toggleDropDown();
          }}
        >
          {label === "Dashboard" ? (
            isActive ? (
              <ActiveDashboardIcon />
            ) : (
              <DashboardIcon />
            )
          ) : label === "My Courses" ? (
            isActive ? (
              <ActiveLearningjourneyIcon />
            ) : (
              <LearningJourneyIcon />
            )
          ) : label === "My Notes" ? (
            isActive ? (
              <ActiveNotesIcon />
            ) : (
              <MyNotesIcon />
            )
          ) : label === "Leaderboard" ? (
            isActive ? (
              <ActiveLeaderboardIcon />
            ) : (
              <LeaderboardIcon />
            )
          ) : label === "Achievements" ? (
            isActive ? (
              <ActiveAchievementIcon />
            ) : (
              <AcheivementsIcon />
            )
          ) : label === "Video Library" ? (
            isActive || (activeNavTab && activeNavTabRoute === "video-hub") ? (
              <ActiveVideolibraryIcon />
            ) : (
              <VideolibraryIcon />
            )
          ) : label === "Events" ? (
            isActive || (activeNavTab && activeNavTabRoute === "events") ? (
              <ActiveEventsIcon />
            ) : (
              <EventsIcon />
            )
          ) : label === "Contact Us" ? (
            isActive ? (
              <ActiveContactusIcon />
            ) : (
              <ContactUsIcon />
            )
          ) : label === "Agile Workbook" && userGroup === "STAGE_TWO" ? (
            isActive ? (
              <ActiveAgileworkbookIcon />
            ) : (
              <AgileWorkbookIcon />
            )
          ) : label === "Agile Maturity Matrix" && userGroup === "STAGE_TWO" ? (
            <MatrixIcon />
          ) : null}

          {label === "Agile Workbook" || label === "Agile Maturity Matrix" ? (
            userGroup === "STAGE_TWO" ? (
              <span
                className={`flex flex-row items-center ${styles.navLinkText}`}
              >
                {label}

                <img
                  src="/icons/arrowUp2.png"
                  alt="arrowUp"
                  className={`w-5 h-4 ml-6 transform transition duration-300 ease-in-out ${rotateValue}`}
                />
              </span>
            ) : null
          ) : (
            <span
              className={`w-full flex flex-row justify-between items-center ${styles.navLinkText}`}
            >
              {label}

              <span>
                {isActive ? (
                  <img
                    src="/icons/white-arrow.svg"
                    alt="arrowUp"
                    className={`w-5 h-5 ml-6  ${rotateValue}`}
                  />
                ) : (
                  <img
                    src="/icons/arrowUp.png"
                    alt="arrowUp"
                    className={`w-5 h-4 ml-6  ${rotateValue}`}
                  />
                )}
              </span>
            </span>
          )}
        </div>
      )}

      {hasDropDown === true &&
      label === "My Courses" &&
      displayDropDown === true ? (
        <div
          className="w-[95%]  h-auto py-2 flex flex-col ml-[10%] capitalize"
          id="course-child-element"
        >
          {subNavItems[0]?.length > 0 &&
            subNavItems[0]?.map((subItems: any) => (
              <div
                key={subItems.id}
                className={`${
                  localStorage.getItem("courseTitle") === subItems.title
                    ? styles.subItemsSelected
                    : styles.subItems
                }`}
                onKeyDown={() => {}}
                role="button"
                tabIndex={0}
                onClick={() => {
                  loadPage(subItems.course_id, subItems.title, subItems.id);
                }}
              >
                {subItems.title}{" "}
                {subItems.clickJourney !== "FIRST" ? imageElement : ""}
              </div>
            ))}
        </div>
      ) : null}
    </div>
  );
}

export default NavItemLink;
