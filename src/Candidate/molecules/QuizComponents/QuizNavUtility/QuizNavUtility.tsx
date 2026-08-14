import styles from "./QuizNavUtility.module.css";

type UtilityProp = {
  Score: string;
  ImageUrl: string;
  Position: string;
};

function QuizNavUtility(props: UtilityProp): JSX.Element {
  const { Score, ImageUrl, Position } = props;

  const addSuffix = (i: number) => {
    const j = i % 10;
    const k = i % 100;
    if (j === 1 && k !== 11) {
      return i + "st";
    }
    if (j === 2 && k !== 12) {
      return i + "nd";
    }
    if (j === 3 && k !== 13) {
      return i + "rd";
    }
    return i + "th";
  };

  return (
    <div className={styles.deskTopFrame}>
      <div className={styles.deskTopContainer}>
        <div className="w-1/3  h-full flex  ">
          <span className="w-12 h-12 rounded-full border-2 border-white">
            <img
              src={ImageUrl}
              alt="score"
              className="w-full h-full rounded-full"
            />
          </span>
          <div className="flex flex-col justify-center items-center ml-2 drop-shadow-sm">
            <div className="text-sm text-crest-white leading-none mt-2">
              My Score
            </div>
            <div className=" text-2xl font-bold text-crest-white ">{Score}</div>
          </div>
        </div>
        <div className="w-1/4 h-full ">
          <div className="w-4/5 h-full rounded-2xl bg-red500 rounded-lg flex flex-rol ">
            <span>
              <img src="/icons/crestCup.png" alt="cup" className="w-16 h-16" />
            </span>
            <span className="ml-12 flex justify-center items-center flex-col">
              <div className={styles.topText}>
                {addSuffix(Number(Position))}
              </div>
              <div className={styles.baseText}>Position</div>
            </span>
          </div>
        </div>
      </div>

      <div className={styles.mobileContainer}>
        <div className="w-full h-full rounded-md bg-crest-red-dark flex flex-row items-center">
          <span className="w-10 h-10 ml-2">
            <img
              src="/icons/CrestLogo1.svg"
              alt="logo"
              className="w-full h-full"
            />
          </span>
          <div className="w-1/5 flex flex-col justify-center items-center ml-2 drop-shadow-sm">
            <div className=" text-xl font-bold text-crest-white  ">{Score}</div>
            <div className=" text-sm text-crest-white leading-none">
              My Score
            </div>
          </div>
          <div className="w-1/5 flex flex-col justify-center items-center ml-2 drop-shadow-sm">
            <div className=" text-xl font-bold text-crest-white  ">
              {addSuffix(Number(Position))}
            </div>
            <div className=" text-sm text-crest-white leading-none">
              Position
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default QuizNavUtility;
