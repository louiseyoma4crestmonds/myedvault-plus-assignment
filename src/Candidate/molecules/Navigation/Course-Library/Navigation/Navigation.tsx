import { useEffect, useState } from "react";
import Router from "next/router";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { getUserCourses } from "src/pages/api/course-manager";
import NavItemLink, {
  ItemLinkProps,
} from "src/Candidate/atoms/NavItemLink/Course-Library/NavItemLink";
import MobileNavItem from "src/Candidate/atoms/MobileNavItem";
import styles from "./Navigation.module.css";

function Navigation() {
  const { data: session, status } = useSession();

  const [width, setWidth] = useState<number>(0);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }

  const isMobile = width <= 768;
  console.log(isMobile);

  // Start as true so all static links render immediately without waiting for API.
  const [navReady, setNavReady] = useState(true);

  console.log(setNavReady);

  const [NavLinks, setNavLinks] = useState([
    {
      label: "My Courses",
      href: "/candidate/course-library/my-courses/all-courses",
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

  const mobileNavLinks = [
    {
      label: "Logout",
      href: "/logout",
    },
    {
      label: "Admin",
      href: "/admin-portal/course-manager/all-courses",
    },
  ];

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
        localStorage.getItem("candidate-courseId") == null
      ) {
        localStorage.setItem(
          "candidate-courseId",
          courseResponse?.data?.data[0]?.course_id
        );
      }

      setNavLinks((prev) =>
        prev.map((nav2: any) => {
          if (nav2.label === "My Courses") {
            return {
              label: "My Courses",
              href: "/candidate/course-library/my-courses/all-courses",
              hasDropDown: true,
              isMobile: window.innerWidth <= 768,
              subNavItems: [courseResponse?.data?.data],
            };
          }
          return nav2;
        })
      );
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

  return (
    <aside className={styles.sidebarContainer}>
      {navReady && (
        <nav className={styles.sidebarPrimaryNav}>
          <Link href="/candidate/course-library/my-courses/all-courses">
            <a className={styles.sidebarBrand}>
              <Image
                src="/images/saas-logo.svg"
                alt="Crest Learn"
                width={140}
                height={26}
              />
            </a>
          </Link>
          {NavLinks.length > 0 &&
            NavLinks.map((item: ItemLinkProps) => (
              <NavItemLink
                {...item}
                key={item.label}
                imageElement={imageElement}
              />
            ))}

          {mobileNavLinks.map((item: ItemLinkProps) => (
            <MobileNavItem {...item} key={item.label} />
          ))}
        </nav>
      )}
    </aside>
  );
}

export default Navigation;
