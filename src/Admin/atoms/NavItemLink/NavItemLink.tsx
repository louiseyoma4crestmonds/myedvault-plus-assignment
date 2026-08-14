import Router from "next/router";
import classNames from "classnames";
import { ItemLinkProps } from "./NavItemLink.types";

import styles from "./NavItemLink.module.css";

function NavItemLink(props: ItemLinkProps) {
  const {
    label,
    isActive,
    setNavMenuItem,
    setCurrentTab,
    activateTab,
    page,
    displayJourneyCallBack,
    isMobile,
  } = props;

  const linkClassName = classNames({
    [styles.navLink]: true,
    [styles.navLinkActive]: isActive,
  });

  return (
    <div className={styles.navFrame}>
      <div
        className={`${linkClassName} cursor-pointer`}
        onKeyDown={() => {}}
        role="button"
        tabIndex={0}
        id={`navItem${label.replaceAll(" ", "")}`}
        onClick={() => {
          setNavMenuItem(["Home", label]);
          setCurrentTab(label);
          activateTab(label);
          localStorage.setItem("current-tab", label);
          if (
            label === "Course Manager" &&
            displayJourneyCallBack &&
            isMobile
          ) {
            displayJourneyCallBack(true);
          } else {
            displayJourneyCallBack(false);
            Router.push(
              {
                pathname: "/" + page,
              },
              "/" + page
            );
          }
        }}
      >
        {<div className={`flex flex-row items-center h-11 px-2`}>{label}</div>}
      </div>
    </div>
  );
}

export default NavItemLink;
