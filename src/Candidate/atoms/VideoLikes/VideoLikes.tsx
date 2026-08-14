import Image from "next/image";

import { VideoLikesProps } from "./VideoLikes.types";

import styles from "./VideoLikes.module.css";

function VideoLikes(props: VideoLikesProps) {
  const { children } = props;

  return (
    <div className={styles.VideoLikesWrapper}>
      <div>
        <Image
          src="/icons/thumbsUp.svg"
          width={15}
          height={15}
          alt="thumbs up"
        />
        <span className={styles.LikesText}> {children} </span>
      </div>
    </div>
  );
}

export default VideoLikes;
