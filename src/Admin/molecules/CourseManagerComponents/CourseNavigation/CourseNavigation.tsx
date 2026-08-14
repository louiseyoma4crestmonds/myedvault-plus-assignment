import { useEffect, useState } from "react";
import Router from "next/router";
import { CourseNavigationProp } from "./CourseNavigation.type";
import styles from "./CourseNavigation.module.css";

function CourseNavigation(props: CourseNavigationProp): JSX.Element {
  const { pageTitle, isMobile, subNavItems } = props;

  console.log("tempporary items on navigation", pageTitle, isMobile);

  const [activeNav, setActiveNav] = useState(subNavItems[0].title);

  useEffect(() => {
    setActiveNav(localStorage.getItem("sub-nav") || subNavItems[0].title);
  }, []);

  return (
    <div className={styles.frame}>
      {subNavItems.length > 0
        ? subNavItems.map((navItems) => (
            <div
              className={`w-[198px] h-12 p-3 
                ${
                  activeNav === navItems.title
                    ? "text-[#663ac9] text-sm font-bold bg-[#eee7f8]/20 border-r-2 border-[#663ac9] flex-col justify-center items-start gap-4 inline-flex"
                    : "border-t border-b border-neutral-100 text-neutral-800 text-sm font-medium justify-start items-center gap-2 inline-flex"
                }
                `}
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              onClick={() => {
                localStorage.setItem("create-course", "stage-1");
                localStorage.setItem("saveNAddTask", "false");
                localStorage.setItem("currentAction", "restart process");
                localStorage.setItem("sub-nav", navItems.title);
                Router.push(
                  {
                    pathname: navItems.url,
                  },
                  navItems.url
                );
              }}
            >
              <span>{navItems.title}</span>
            </div>
          ))
        : null}
    </div>
  );
}

export default CourseNavigation;
