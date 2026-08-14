import styles from "./QuizNavUtility.module.css";

type UtilityProp = {
  Score: string;
  CrestCoin: string;
  Badge: string;
  ImageUrl: string;
  Position: string;
};

function QuizNavUtility(props: UtilityProp): JSX.Element {
  const { Score, CrestCoin, Badge, ImageUrl, Position } = props;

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
        <div className="w-1/3 h-full flex flex-row ">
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
        <div className="w-1/4 h-full">
          <div className="w-4/5 h-full rounded-2xl bg-crest-red-dark flex flex-rol ">
            <span>
              <img
                src="/icons/crestCup.png"
                alt="cup"
                className="absolute -ml-5 -mt-2 w-16 h-16"
              />
            </span>
            <span className="ml-12 flex justify-center items-center flex-col">
              <div className={styles.topText}>
                {addSuffix(Number(Position))}
              </div>
              <div className={styles.baseText}>Position</div>
            </span>
          </div>
        </div>
        <div className="w-2/5 h-full">
          <div className="w-full h-full rounded-2xl bg-crest-red-dark flex flex-row">
            <div className="w-1/2 h-full">
              <span>
                <img
                  src="/icons/crestCoin.png"
                  alt="coin"
                  className="absolute -ml-2 w-12 h-12"
                />
              </span>
              <span className="flex justify-center items-center flex-col ml-2 h-full">
                <div className={styles.topText}>{CrestCoin}</div>
                <div className={styles.baseText}>Crestcoins</div>
              </span>
            </div>
            <div className="w-1/2 h-full">
              <span>
                {Number(Badge) === 0 ? (
                  <img
                    src="/icons/noBadge.png"
                    alt="badge"
                    className="absolute w-12 h-12 ml-2"
                  />
                ) : Number(Badge) === 1 ? (
                  <img
                    src="/icons/badgeBronze.png"
                    alt="bronze"
                    className="absolute w-12 h-12 ml-2"
                  />
                ) : Number(Badge) === 2 ? (
                  <img
                    src="/icons/badgeSilver.png"
                    alt="silver"
                    className="absolute w-12 h-12 ml-2"
                  />
                ) : (
                  <img
                    src="/icons/badgeGold.png"
                    alt="gold"
                    className="absolute w-12 h-12 ml-2"
                  />
                )}
              </span>
              <span className="flex justify-center items-center flex-col h-full ml-4">
                <div className={styles.topText}>{Badge}</div>
                <div className={styles.baseText}>Badge</div>
              </span>
            </div>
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
          <div className="w-1/5 flex flex-col justify-center items-center ml-2 drop-shadow-sm">
            <div className=" text-xl font-bold text-crest-white ">
              {CrestCoin}
            </div>
            <div className=" text-sm text-crest-white leading-none">
              Crestcoin
            </div>
          </div>
          <div className="w-1/5 flex flex-col justify-center items-center ml-2 drop-shadow-sm">
            <div className=" text-xl font-bold text-crest-white  ">{Badge}</div>
            <div className=" text-sm text-crest-white leading-none">Badge</div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default QuizNavUtility;
