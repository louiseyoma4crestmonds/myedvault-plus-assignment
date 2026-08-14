import Router, { useRouter } from "next/router";
import { useEffect, useState } from "react";
import classNames from "classnames";
import Link from "next/link";
// import DashboardIcon from "src/Candidate/atoms/Icons/Dashboard";
import MyNotesIcon from "src/Candidate/atoms/Icons/MyNotes";
import VideolibraryIcon from "src/Candidate/atoms/Icons/Videolibrary";
import LearningJourneyIcon from "src/Candidate/atoms/Icons/LearningJourney";
// import ActiveDashboardIcon from "../../../Icons/ActiveDashboardIcon";
import ActiveNotesIcon from "../../../Icons/ActiveNotesIcon";
import ActiveVideolibraryIcon from "../../../Icons/ActiveVideolibraryIcon";
import ActiveLearningjourneyIcon from "../../../Icons/ActiveLearningjourneyIcon";
import ActiveEventsIcon from "../../../Icons/ActiveEventsIcon";
import EventsIcon from "../../../Icons/EventsIcon";
import { ItemLinkProps } from "./NavItemLink.types";

import styles from "./NavItemLink.module.css";

function NavItemLink(props: ItemLinkProps) {
  const { label, href, isMobile, subNavItems } = props;

  // console.log(">>>>>>>>>>",label.split(" ").length)

  const router = useRouter();
  const [displayDropDown, setDisplayDropDown] = useState(
    router.pathname.includes("course")
  );

  const isActive = router.pathname === href;
  const [activeNavTab, setActiveNavTab] = useState(false);
  const [activeNavTabRoute, setActiveNavTabRoute] = useState("");

  const linkClassName = classNames({
    [styles.navLink]: true,
    [styles.navLinkActive]: activeNavTab,
    [styles.navLinkActive]: isActive,
  });

  const toggleDropDown = () => {
    Router.push(
      {
        pathname: "/candidate/course-library/my-courses/all-courses",
      },
      "/candidate/course-library/my-courses/all-courses"
    );

    setDisplayDropDown(!displayDropDown);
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
    <div id={`${label}`} className={styles.navFrame}>
      <input
        type="hidden"
        value={subNavItems !== undefined ? subNavItems[0]?.length : 0}
        id="nav-course-length"
      />

      {isMobile === true ? (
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
          {label === "My Courses" ? (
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
          ) : null}

          {
            <div
              className={`flex ${
                label === "My Courses" ? "w-full justify-between " : " "
              } flex-row items-center ${styles.navLinkText}`}
              id="course-manager-navbutton"
            >
              <span>{label}</span>
            </div>
          }
        </div>
      ) : (
        <Link href={href}>
          <a
            className={
              router.pathname.includes(
                label.includes("Courses") || label.includes("Notes")
                  ? label.split(" ")[1].toLowerCase()
                  : label.split(" ")[0].toLowerCase()
              )
                ? `${styles.navLinkActive} ${styles.navLink}`
                : linkClassName
            }
            id={`navItem${label.replaceAll(" ", "")}`}
          >
            {label === "My Courses" ? (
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
            ) : null}

            <span>{label}</span>
          </a>
        </Link>
      )}
    </div>
  );
}

export default NavItemLink;
