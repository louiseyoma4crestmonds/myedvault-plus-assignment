import React, { useEffect, useState } from "react";
import Router from "next/router";
import { NavBarProps } from "./NavBar.types";
import styles from "./NavBar.module.css";

function NavBar(props: NavBarProps): JSX.Element {
  const { navBarItems, passActiveItemToParent, activeItem, pageUrl } = props;
  const [activeNavBarItem, setActiveNavBarItem] = useState(activeItem);
  const defaultNavBarItem = activeItem;

  useEffect(() => {
    passActiveItemToParent(activeNavBarItem);
  }, [activeNavBarItem]);

  return (
    <div className={styles.NavBar}>
      {navBarItems.map((item: string) => (
        <div
          onClick={() => {
            setActiveNavBarItem(item);
            passActiveItemToParent(item);
            if (item === activeNavBarItem) {
              // do nothing;
            } else if (item === defaultNavBarItem) {
              Router.replace({ pathname: `${pageUrl}` });
            } else {
              Router.replace({ pathname: `${pageUrl}/${item}` });
            }
          }}
          role="button"
          tabIndex={0}
          onKeyDown={() => {
            setActiveNavBarItem(item);
            passActiveItemToParent(item);
            Router.push({ pathname: `${pageUrl}/${item}` });
          }}
          className={item === activeNavBarItem ? styles.activeNavBarItem : ""}
        >
          {item.replace("-", " ")}
        </div>
      ))}
    </div>
  );
}
export default NavBar;
