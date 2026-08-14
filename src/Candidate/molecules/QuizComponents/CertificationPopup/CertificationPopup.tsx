import Image from "next/image";
import { useRouter } from "next/router";
import { useOnClickOutside } from "usehooks-ts";
import { useEffect, useRef, useState } from "react";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import styles from "./CertificationPopup.module.css";

type CertificationPopupProps = {
  imgClicked: boolean;
  lastObjective: boolean;
  learningJourney: string;
  lastCourse: boolean;
  courseTitle: string;
  totalCourse: number;
  completedLength: number;
};

function CertificationPopup(props: CertificationPopupProps) {
  const {
    imgClicked,
    lastObjective,
    learningJourney,
    lastCourse,
    courseTitle,
    totalCourse,
    completedLength,
  } = props;

  console.log(totalCourse, "  ", completedLength, "hjkbjnk", lastCourse);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const loadDashboard = () => {
    localStorage.setItem("pendingDownload", "pending");
    localStorage.setItem("startSecondJourney", "pending");
    localStorage.setItem("numberOfDownload", "1");
    router.push("/candidate/learningJourney");
  };

  useOnClickOutside(dropdownRef, () => {
    loadDashboard();
  });

  const [value, setValue] = useState(0);

  useEffect(() => {
    setValue(completedLength / totalCourse);
  }, []);

  return (
    <div>
      {imgClicked === true ? (
        <div className="bg-crest-black bg-opacity-50 top-0 bottom-0 left-0 right-0 flex justify-center items-center absolute">
          <div className={styles.certificatePopupWrapper} ref={dropdownRef}>
            <div>
              <Image
                src="/icons/ribbon3.svg"
                alt="ribbon"
                width={300}
                height={130}
                layout="responsive"
                objectFit="cover"
                className="rounded-t-lg"
              />
            </div>
            <div className={styles.certificatePopupText}>
              <img src="/icons/Congratulations.png" alt="dd" />
            </div>
            <div className={styles.certificatePopupTitle}>
              {lastObjective === true && learningJourney.toUpperCase()}
            </div>
            <div className={styles.certificatePopupSpan}>
              Great job on completing {courseTitle}. You&apos;ve done
              brilliantly excellent.
            </div>

            <div className="w-full flex justify-center mt-4 h-16">
              <div className=" h-full px-10 bg-[#FAFAFA] rounded-lg flex items-center justify-center">
                <div className="w-12 h-12 mr-4">
                  <CircularProgressbar
                    value={value}
                    maxValue={1}
                    text={`${Math.round(value * 100)}%`}
                    strokeWidth={15}
                    styles={buildStyles({
                      // Whether to use rounded or flat corners on the ends - can use 'butt' or 'round'
                      strokeLinecap: "round",

                      // Text size
                      textSize: "25px",

                      // How long animation takes to go from one percentage to another, in seconds
                      pathTransitionDuration: 0.5,

                      // Can specify path transition in more detail, or remove it entirely
                      // pathTransition: 'none',

                      // Colors
                      pathColor: `rgba(38,27,164, ${(value * 100) / 100})`,
                      textColor: "#261BA4",
                      trailColor: "#d1d0db",
                      backgroundColor: "#3e98c7",
                    })}
                  />
                </div>
                <div className="flex h-full items-center text-[#3D3D3D]">
                  {`${completedLength}/${totalCourse} COURSES COMPLETED `}
                </div>
              </div>
            </div>
            <div className=" w-full flex justify-center gap-x-8 mt-6 phone:flex-col phone:px-4 phone:gap-y-4">
              <button
                type="button"
                className={styles.nextButton}
                onClick={() => {
                  loadDashboard();
                  // if (lastCourse === true) {
                  //   loadDashboard();
                  // } else {
                  //   localStorage.setItem("candidateStage", "intro");
                  //   window.location.reload();
                  // }
                }}
              >
                <span className="flex items-center">
                  <span>
                    {lastCourse === true ? "Go to Dashboard" : "Next Course"}{" "}
                  </span>
                  <img
                    src="/images/arrow-right.svg"
                    className="ml-2"
                    alt="kk1"
                  />
                </span>
              </button>
            </div>
            {/** <div className={styles.certificatePopupBtnDiv}>
        <button type="button" className={styles.certificatePopupBtn}>
          <Image src={downloadIcon2} /> Download/View your certificate
        </button>
      </div> */}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default CertificationPopup;
