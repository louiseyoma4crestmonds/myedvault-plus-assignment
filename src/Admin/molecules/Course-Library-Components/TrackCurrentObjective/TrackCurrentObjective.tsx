import { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Button from "src/Candidate/atoms/Button";
import Backdrop from "../../Backdrop";
import { LearningObjectiveModalProps } from "./TrackCurrentObjective.types";
import styles from "./TrackCurrentObjectivea.module.css";

function TrackCurrentObjective(
  props: LearningObjectiveModalProps
): JSX.Element {
  const {
    title,
    message,
    buttonText,
    setShowModal,
    statePop,
    setBlinkState,
    isMobile,
    // setBlinkState2,
  } = props;

  console.log(message, buttonText, statePop, isMobile);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(dropdownRef, () => {
    setShowModal(false);
    setBlinkState(false);
  });

  const getViewArea = () => {
    const element = document.getElementById("taskInProgressScroll");
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Backdrop>
      <div className={styles.frame} ref={dropdownRef}>
        <div className="w-full flex justify-end">
          <span
            className="cursor-pointer"
            onClick={() => {
              setShowModal(false);
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
          >
            <img
              src="/icons/close-circle.svg"
              width={24}
              height={24}
              alt="close circle"
            />
          </span>
        </div>
        <div className={styles.modalTitle}>
          <img
            src="/icons/courseLibraryIcons/BluePadlock.svg"
            alt="lock"
            width={96}
            height={96}
          />
        </div>
        <div className="w-full text-[28px] font-bold text-[#262626] text-center">
          Module Locked
        </div>
        <div className={styles.messageStyle}>
          To access this module, please complete the previous module(s) in this
          course.
        </div>
        <div className={styles.buttonFrame}>
          <Button
            variant="blackFrame"
            width={title === "Achievement Unlocked!" ? "full" : "normal"}
            onClick={() => {
              setShowModal(false);
            }}
          >
            <p className="w-full px-[48px]">Close</p>
          </Button>
          {title === "Achievement Unlocked!" ? null : (
            <Button
              variant="quizPrimaryBlue500"
              width="normal"
              id="go-to-currentObjective-Modal"
              onClick={() => {
                //  setBlinkState2(true);
                getViewArea();
                setBlinkState(true);
                setShowModal(false);
              }}
            >
              <p className="w-full px-[20px]">Go to current Module</p>
            </Button>
          )}
        </div>
      </div>
    </Backdrop>
  );
}

export default TrackCurrentObjective;
