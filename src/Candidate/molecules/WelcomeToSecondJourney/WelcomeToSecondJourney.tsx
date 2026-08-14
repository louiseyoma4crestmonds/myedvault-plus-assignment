import { useOnClickOutside } from "usehooks-ts";
import { useRef } from "react";
import Router from "next/router";
import { UserDataProps } from "src/services/dataTypeDefinition.type";
import Backdrop from "../Backdrop";
import styles from "./WelcomeToSecondJourney.module.css";

export type WelcomeToSecondJourneyProps = {
  UserData: UserDataProps;
  setDisplayWelcome: (arg: boolean) => void;
};

function WelcomeToSecondJourney(
  props: WelcomeToSecondJourneyProps
): JSX.Element {
  const { UserData, setDisplayWelcome } = props;
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(dropdownRef, () => {
    setDisplayWelcome(false);
  });
  const loadLearningJourneyPage = () => {
    localStorage.removeItem("startSecondJourney");
    Router.push(
      {
        pathname: "/learningJourney",
        query: {
          stage: "2",
          currentJourney: UserData.user.role,
        },
      },
      "/learningJourney"
    );
  };

  return (
    <Backdrop>
      <div className={styles.frame} ref={dropdownRef}>
        <div className="w-full flex justify-center ">
          <img
            src={"/images/WelcometoSecond.svg"}
            className="phone:w-[90%]"
            alt="pp"
          />
        </div>
        <div className=" w-full px-14 text-center text-xl text-crest-gray py-10 phone:px-6">
          Explore advanced topics, gain new skills, and unlock achievements
          along the way. Click &apos;Start learning&apos; to begin your next
          journey and expand your knowledge further. Let&apos;s get started!
        </div>
        <div className="w-full flex justify-center ">
          <button
            type="button"
            className={styles.downloadButton}
            onClick={() => {
              loadLearningJourneyPage();
            }}
          >
            Start learning
          </button>
        </div>
      </div>
    </Backdrop>
  );
}
export default WelcomeToSecondJourney;
