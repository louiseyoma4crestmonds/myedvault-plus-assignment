import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { appURL } from "src/services/connection";
import { VideoDislikesProps } from "./VideoDislikes.types";

import styles from "./VideoDislikes.module.css";

function VideoDislikes(props: VideoDislikesProps) {
  const { videoId } = props;

  const { data: session } = useSession();
  const token = session?.user.user.token.token.userToken;
  const email = session?.user.user.token.token.email;
  const [videoDislike, setVideoDislike] = useState();

  const postDisLike = (readyToPost: any) => {
    const data = {
      video_id: videoId,
      is_liked: true,
      email,
    };

    if (readyToPost === true) {
      axios
        .post(`${appURL}/video-library/dislike-video`, data, {
          headers: {
            Authorization: `Token ${token}`,
          },
        })
        .then((response) => {
          setVideoDislike(response.data.data);
          console.log(response.data.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const handleClick = () => {
    postDisLike(true);
  };

  return (
    <div className={styles.VideoDislikeDiv}>
      <div
        onClick={handleClick}
        onKeyDown={handleClick}
        role="button"
        tabIndex={0}
      >
        <Image
          src="/icons/thumbsDown.svg"
          width={15}
          height={15}
          alt="thumb down"
        />
      </div>
      {videoDislike === true ? <span>Disliked</span> : <span>Dislike</span>}
    </div>
  );
}

export default VideoDislikes;
