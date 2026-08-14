import { formatDate } from "src/pages/api/course-manager";
import styles from "./CourseAnalysisData.module.css";

type LayoutVariant = "portrait" | "landscape";

type CourseAnalysisDataProps = {
  layout: LayoutVariant;
  isMobile: boolean;
  totalModule: number;
  totalQuiz: number;
  totalVideo: number;
  totalDoc: number;
  videoDuration: string;
  docDuration: string;
  lastUpdated: string;
};

function CourseAnalysisData(props: CourseAnalysisDataProps): JSX.Element {
  const {
    layout,
    isMobile,
    totalModule,
    totalQuiz,
    totalVideo,
    totalDoc,
    videoDuration,
    docDuration,
    lastUpdated,
  } = props;

  console.log("LLLLLLL", videoDuration.split(":")[0], docDuration);

  return (
    <div className={styles.frame}>
      <div className={styles.title1}>This Course includes:</div>
      <div
        className={`${styles.box1} ${
          layout === "portrait" ? "flex-col gap-y-4" : " gap-x-8"
        } `}
      >
        <div className={styles.itemsFlow}>
          <img
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/courseAnalysisIcon/ModuleAnalysis.svg"
            width={isMobile ? 24 : 28}
            height={isMobile ? 24 : 28}
            alt="module analysis"
          />
          <span>
            {totalModule} {Number(totalModule) > 1 ? "Modules" : "Module"}
          </span>
        </div>
        <div className={styles.itemsFlow}>
          <img
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/courseAnalysisIcon/video-square.svg"
            width={isMobile ? 24 : 28}
            height={isMobile ? 24 : 28}
            alt="video"
          />
          <span>
            {totalVideo} {Number(totalVideo) > 1 ? "Videos" : "Video"}
          </span>
        </div>
        <div className={styles.itemsFlow}>
          <img
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/courseAnalysisIcon/document-text.svg"
            width={isMobile ? 24 : 28}
            height={isMobile ? 24 : 28}
            alt="document text"
          />
          <span>
            {totalDoc} {Number(totalDoc) > 1 ? "Documents" : "Document"}
          </span>
        </div>
        <div className={styles.itemsFlow}>
          <img
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/courseAnalysisIcon/message-question.svg"
            width={isMobile ? 24 : 28}
            height={isMobile ? 24 : 28}
            alt="message quesyion"
          />
          <span>
            {totalQuiz} {Number(totalQuiz) > 1 ? "Quizes" : "Quiz"}
          </span>
        </div>
      </div>

      <div
        className={`${styles.section2} ${
          layout === "portrait" ? "flex-col gap-y-4" : " gap-x-4 mt-4"
        } `}
      >
        {/* <div className={styles.box2}>
          <div className={styles.title2}>Total Videos Duration</div>
          <div className={styles.items2}>
            {videoDuration.split(":")[0].replace(/^0+/, "") === ""
              ? ""
              : `${videoDuration.split(":")[0].replace(/^0+/, "")} ${
                  Number(videoDuration.split(":")[0].replace(/^0+/, "")) > 1
                    ? "Hours"
                    : "Hour"
                }`}
            {` ${videoDuration.split(":")[1]}Minutes`}
          </div>
        </div> */}
        {/* <div className={styles.box2}>
          <div className={styles.title2}>Total Document Duration</div>
          <div className={styles.items2}>
            {docDuration.split(":")[0].replace(/^0+/, "")}
            {docDuration.split(":")[0].replace(/^0+/, "") === "" ? "" : "Hours"}
            {docDuration.split(":")[1].replace(/^0+/, "") === ""
              ? "0"
              : docDuration.split(":")[1]}{" "}
            Minutes
          </div>
        </div> */}

        <div className={styles.box2}>
          <div className={styles.title2}>Last Updated</div>
          {/* <div className={styles.items2}>June 20, 2025</div> */}
          <div className={styles.items2}>{formatDate(lastUpdated)}</div>
        </div>
      </div>
    </div>
  );
}

export default CourseAnalysisData;
