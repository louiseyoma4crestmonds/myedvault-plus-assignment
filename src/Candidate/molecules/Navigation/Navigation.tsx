import { useEffect, useState } from "react";
import Router from "next/router";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { getUserCourses } from "src/pages/api/course-manager";
import NavItemLink, { ItemLinkProps } from "src/Candidate/atoms/NavItemLink";
import { NavigationProp } from "./Navigation.types";
import styles from "./Navigation.module.css";

function Navigation(props: NavigationProp) {
  const { setOpen } = props;
  const { data: session, status } = useSession();

  const [width, setWidth] = useState<number>(0);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }

  const isMobile = width <= 768;

  // Start as true so static links (My Notes, Video Library, Events) render immediately.
  // My Courses sub-items are filled in once getUserCourses resolves.
  const [navReady, setNavReady] = useState(true);

  console.log(setNavReady);

  const [NavLinks, setNavLinks] = useState([
    {
      label: "My Courses",
      href: "/candidate/learningJourney",
      hasDropDown: true,
      isMobile,
      subNavItems: [],
    },
    {
      label: "My Notes",
      href: "/candidate/notes",
    },

    {
      label: "Video Library",
      href: "/candidate/video-hub/home",
    },

    {
      label: "Events",
      href: "/candidate/events",
    },

    {
      label: "Assignments",
      href: "/assignment/learner/assignments",
    },
  ]);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  useEffect(() => {
    if (status !== "authenticated" || !session) return;

    const email = session.user.user.token.token.userData.data[0].user.email;
    const userToken = session.user.user.token.token.userToken;

    localStorage.setItem("userEmail", email);

    getUserCourses(email, userToken).then((courseResponse) => {
      if (!courseResponse) return;

      if (
        courseResponse?.data?.data[0] != null &&
        (localStorage.getItem("candidate-courseId") == null ||
          localStorage.getItem("courseId") == null)
      ) {
        localStorage.setItem(
          "candidate-courseId",
          courseResponse?.data?.data[0]?.course_id
        );
        localStorage.setItem("courseId", courseResponse?.data?.data[0]?.id);
      } else if (
        !courseResponse?.data?.data.includes(localStorage.getItem("courseId"))
      ) {
        localStorage.setItem("courseId", courseResponse?.data?.data[0]?.id);
      }

      setNavLinks((prev) =>
        prev.map((nav2: any) => {
          if (nav2.label === "My Courses") {
            return {
              label: "My Courses",
              href: "/candidate/learningJourney",
              hasDropDown: true,
              isMobile: window.innerWidth <= 768,
              subNavItems: [courseResponse?.data?.data],
            };
          }
          return nav2;
        })
      );
      localStorage.setItem("navReady", "true");
    });
  }, [status, session]);

  useEffect(() => {
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const imageElement = null;

  const closeSidebar = () => {
    setOpen?.(false);
  };

  return (
    <aside className={styles.sidebarContainer}>
      {navReady && (
        <nav className={styles.sidebarPrimaryNav}>
          <Link href="/candidate/learningJourney">
            <a className={styles.sidebarBrand}>
              <Image
                src="/images/saas-logo.svg"
                alt="Crest Learn"
                width={140}
                height={26}
              />
            </a>
          </Link>
          <div className={styles.sidebar_header}>
            <Image
              src="/images/saas-logo.svg"
              alt="Crest Learn"
              width={140}
              height={26}
            />
            <Image
              src="/icons/closeBtn.svg"
              alt="close button"
              width={25}
              height={25}
              onClick={closeSidebar}
            />
          </div>
          {NavLinks.length > 0 &&
            NavLinks.map((item: ItemLinkProps) => (
              <NavItemLink
                {...item}
                key={item.label}
                imageElement={imageElement}
              />
            ))}
        </nav>
      )}
    </aside>
  );
}

export default Navigation;
