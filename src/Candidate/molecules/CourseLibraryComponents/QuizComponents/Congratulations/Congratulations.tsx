import Image from "next/image";

import Button from "src/Candidate/atoms/Button";
import styles from "./Congratulations.module.css";

type Options = "modal" | "page";

type CongratulationsProp = {
  variant: Options;
  isMobile: boolean;
  courseTitle: string;
  modules: number;
  averageScore: number;
};

function Congratulations(props: CongratulationsProp): JSX.Element {
  const { variant, isMobile, courseTitle, modules, averageScore } = props;

  // const [isMobile, setIsMobile] = useState(false);
  // function handleWindowSizeChange() {
  //   setIsMobile(window.innerWidth <= 768);
  // }

  // useEffect(() => {
  //   setIsMobile(window.innerWidth <= 768);

  //   window.addEventListener("resize", handleWindowSizeChange);
  //   return () => {
  //     window.removeEventListener("resize", handleWindowSizeChange);
  //   };
  // }, []);

  return (
    <div
      className={`${styles.frame} ${
        variant === "modal"
          ? "w-[640px] pb-10"
          : "w-[640px]  border-[1px] border-[#F5F5F5]"
      } `}
    >
      <div className={styles.topArea}>
        <img
          src="/icons/courseLibraryIcons/QuizIcon/congratBanner.svg"
          className=" object-fill"
          alt="congratulation"
          width="100%"
          height="100%"
        />
        {/* <Image src="/icons/courseLibraryIcons/QuizIcon/congratBanner.svg"  alt="" layout="fill"  style={{ width: '100%', height: 'auto', objectFit: 'contain' }} /> */}
      </div>
      <div className={styles.bottomArea}>
        <Image
          src="/icons/Congratulations.png"
          width={293}
          height={37}
          alt=""
        />

        <div className={styles.congratText}>
          Great job on completing {courseTitle} ! You’ve successfully completed
          all <span className="font-bold">{modules} modules</span> and achieved
          a <span className="font-bold">{averageScore}%</span> average score.
        </div>
      </div>
      {variant === "page" && <div className={styles.bottomSpace} />}

      {variant === "modal" && (
        <div className={styles.bottonArea}>
          <div className={styles.innerBottonArea}>
            <Button
              variant="quizPrimaryBlue500"
              width={isMobile ? "full" : "normal"}
            >
              <span className="flex gap-x-2 items-center justify-center">
                <Image
                  src="/icons/courseLibraryIcons/QuizIcon/diagram.svg"
                  width={16}
                  height={16}
                  alt=""
                />
                <span>View Performance Summary</span>
              </span>
            </Button>

            <Button
              variant="secondaryBlue500"
              width={isMobile ? "full" : "normal"}
            >
              <span className="flex gap-x-2 items-center justify-center">
                <span>Go to Dashboard</span>
                <Image
                  src="/icons/courseLibraryIcons/QuizIcon/right.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
export default Congratulations;
