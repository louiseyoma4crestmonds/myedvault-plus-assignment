import { useEffect, useState } from "react";
import styles from "./VideoScreen.module.css";

type VideoScreenProp = {
  videoUrl: string;
  playVideo: boolean;
  setPlayVideo: (arg: boolean) => void;
  setVideoEnded: (arg: boolean) => void;
  setVideoBtnText: (arg: string) => void;
};

function VideoScreen(props: VideoScreenProp): JSX.Element {
  const { videoUrl, playVideo, setPlayVideo, setVideoEnded, setVideoBtnText } =
    props;

  const [firstLoad, setFirstLoad] = useState(true);
  console.log("VIDEO URLllll", videoUrl);

  useEffect(() => {
    const videoPlayer = document.querySelector("video");
    if (playVideo === true) {
      videoPlayer?.play();
    }
  }, [playVideo]);

  useEffect(() => {
    const videoPlayer = document.querySelector("video");

    if (videoPlayer && firstLoad === false) {
      videoPlayer.src = videoUrl;
      videoPlayer?.load();

      videoPlayer?.play();
    }
  }, [videoUrl]);

  useEffect(() => {
    const videoElement = document.querySelector("video");
    videoElement?.addEventListener("ended", function () {
      console.log("Video has finished playing.");
      setPlayVideo(false);
      setVideoEnded(true);
      setVideoBtnText("Rewatch Lesson");
    });
    setFirstLoad(false);
  }, []);

  return (
    <div className={styles.frame}>
      <video
        width="100%"
        height="100%"
        autoPlay={false}
        controls
        controlsList="nodownload"
        className={styles.videoControl}
        id="learnersVideoScreen"
        playsInline
      >
        <source src={videoUrl} type="video/mp4" />
        <track
          src="captions_en.vtt"
          kind="captions"
          srcLang="en"
          label="english_captions"
        />
        :-( Your browser does not support the video format!
      </video>
    </div>
  );
}

export default VideoScreen;
