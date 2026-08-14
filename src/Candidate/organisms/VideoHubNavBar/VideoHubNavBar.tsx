import React, { useEffect, useState } from "react";
import Router from "next/router";
import { VideoHubNavBarProps } from "./VideoHubNavBar.types";
import styles from "./VideoHubNavBar.module.css";

function VideoHubNavBar(props: VideoHubNavBarProps): JSX.Element {
  const { navBarItems, passActiveItemToParent, activeItem } = props;
  const [activeNavBarItem, setActiveNavBarItem] = useState(activeItem);

  useEffect(() => {
    passActiveItemToParent(activeNavBarItem);
  });

  return (
    <div className={styles.videoHubNavBar}>
      {navBarItems.map((item: string) => (
        <div
          onClick={() => {
            setActiveNavBarItem(item);
            passActiveItemToParent(item);
            if (item === "Videos") {
              Router.push({ pathname: `/candidate/video-hub/home` });
            } else {
              Router.push({ pathname: `/candidate/video-hub/home/${item}` });
            }
          }}
          role="button"
          tabIndex={0}
          onKeyDown={() => {
            setActiveNavBarItem(item);
            passActiveItemToParent(item);
            Router.push({ pathname: `/candidate/video-hub/home/${item}` });
          }}
          className={item === activeNavBarItem ? styles.activeNavBarItem : ""}
        >
          {item.replace("-", " ")}
        </div>
      ))}
    </div>
  );
}
export default VideoHubNavBar;
