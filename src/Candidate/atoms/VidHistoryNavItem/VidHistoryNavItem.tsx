import axios from "axios";
import { useSession } from "next-auth/react";
import { appURL } from "src/services/connection";
import { VidHistoryNavItemProps } from "./VidHistoryNavItem.types";

import styles from "./VidHistoryNavItem.module.css";

function VidHistoryNavItem(props: VidHistoryNavItemProps) {
  const { id, title, activeTab, setActiveTab, setStatus, statusNeeded } = props;
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userToken;
  const email = session?.user.user.token.token.email;

  const handleClick = () => {
    setActiveTab(id);
  };

  const getVideosInProgress = () => {
    axios
      .get(`${appURL}/video-library/video-list/${email}/status/IN PROGRESS`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then((res) => {
        if (res.data.data[0].length >= 1) {
          setStatus(res.data.data[0].length);
        } else {
          setStatus("0");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getFavouritedVideos = () => {
    axios
      .get(`${appURL}/video-library/favourited/video/list/${email}`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then((response) => {
        if (response.data.data[0].length >= 1) {
          setStatus(response.data.data[0].length);
        } else {
          setStatus("0");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getCompletedVideos = () => {
    axios
      .get(`${appURL}/video-library/video-list/${email}/status/COMPLETED`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then((response) => {
        if (response.data.data[0].length >= 1) {
          setStatus(response.data.data[0].length);
        } else {
          setStatus("0");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if (statusNeeded === "inProgress") {
    getVideosInProgress();
  }
  if (statusNeeded === "isFavourite") {
    getFavouritedVideos();
  }
  if (statusNeeded === "isCompleted") {
    getCompletedVideos();
  }

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleClick}
      role="button"
      tabIndex={0}
      className={`  ${
        activeTab === id
          ? `${styles.vidHistoryNavActive}`
          : `${styles.vidHistoryNavNotActive}`
      }  `}
    >
      {title}
    </div>
  );
}

export default VidHistoryNavItem;
