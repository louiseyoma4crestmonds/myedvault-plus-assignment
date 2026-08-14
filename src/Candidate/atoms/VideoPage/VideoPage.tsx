import styles from "./VideoPage.module.css";

type VideoProps = {
  contentBody: string;
};
function VideoPage(props: VideoProps): JSX.Element {
  const { contentBody } = props;

  const videoUrl = contentBody;

  return (
    <div
      className={styles.videoFrame}
      onContextMenu={(e) => e.preventDefault()}
    >
      <video
        width="100%"
        height="100%"
        autoPlay
        controls
        controlsList="nodownload"
        className={styles.videoControl}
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
export default VideoPage;
