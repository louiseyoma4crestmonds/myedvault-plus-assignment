import { useState, useEffect } from "react";
import axios from "axios";
import Router from "next/router";
import { useSession } from "next-auth/react";
import { appURL } from "src/services/connection";
import {
  updateVideoViews,
  updateCompletedVideoCount,
  setVideoWatchProgress,
  updateVideoDuration,
} from "src/pages/api/videoLibrary";
import { VideoInstanceProps } from "./VideoInstance.types";

import styles from "./VideoInstance.module.css";

function VideoInstance(props: VideoInstanceProps) {
  const { videoId, videoDetails } = props;
  const [videoRef, setVideoRef] = useState<any>(null);

  const { data: session } = useSession();
  const token = session?.user.user.token.token.userToken;
  const email = session?.user.user.token.token.email;

  /* eslint-disable @typescript-eslint/no-unused-vars */
  const [videoState, setVideoState] = useState<boolean | any>();
  /* eslint-disable @typescript-eslint/no-unused-vars */

  const [videoDuration, setVideoDuration] = useState(0);
  const [watchedSeconds, setWatchedSeconds] = useState(
    Router.query.watchedSeconds
  );
  const [startTime, setStartTime] = useState(Router.query.watchedSeconds);

  const handleLoadedMetadata = (event: any) => {
    const durationInSeconds = event.target.duration;
    setVideoDuration(durationInSeconds);
    if (videoRef) {
      videoRef.currentTime = watchedSeconds; // Start video at the specified timestamp (in seconds)
    }
  };

  const handleTimeUpdate = (event: any) => {
    setWatchedSeconds(event.target.currentTime);
  };

  useEffect(() => {
    if (watchedSeconds && videoId && token) {
      setVideoWatchProgress(videoId, Number(watchedSeconds), token);
    }
  });

  useEffect(() => {
    if (videoId) {
      updateVideoDuration(videoId, videoDuration, token);
    }
  });

  const setVideoStatus = (progress: any) => {
    const status = {
      status: progress,
    };
    axios
      .post(`${appURL}/video-library/${email}/${videoId}`, status, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then(() => {
        updateCompletedVideoCount(email, token);
        setVideoState(true);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  /* eslint-disable jsx-a11y/media-has-caption */
  return (
    <div
      className={styles.VideoInstanceWrapper}
      onContextMenu={(e) => e.preventDefault()}
    >
      <video /* eslint-disable jsx-a11y/media-has-caption */
        ref={(ref: any) => setVideoRef(ref)}
        id={videoId}
        className={styles.VideoScreenDimension}
        autoPlay
        controls
        controlsList="nodownload"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => {
          setVideoStatus("IN PROGRESS");
          updateVideoViews(videoId, token);
        }}
        onEnded={() => {
          setVideoStatus("COMPLETED");
        }}
      >
        <source src={videoDetails} type="video/mp4" />
        :-( Your browser does not support the video format!
      </video>
    </div>
  );
}
/* eslint-disable jsx-a11y/media-has-caption */

export default VideoInstance;
