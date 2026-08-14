import { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Button from "../../atoms/Buttons";
import Backdrop from "../Backdrop";
import { LearningObjectiveModalProps } from "./LearningObjectiveModal.types";
import styles from "./LearningObjectiveModal.module.css";

function LearningObjectiveModal(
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
    //  userLearningJourneyMain,
    setBlinkState2,
  } = props;
  const dropdownRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(dropdownRef, () => {
    setShowModal(false);
    setBlinkState(false);
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={dropdownRef}>
        <div className={styles.modalTitle}>
          {title}
          {statePop === "locked" ? (
            <img
              src="/icons/keyLock.png"
              alt="lock"
              className="w-8 h-8 ml-2 phone:w-4 phone:h-4 "
            />
          ) : statePop === "premium" ? (
            <img
              src="/icons/StarModal.png"
              alt="star"
              className="w-8 h-8 ml-2"
            />
          ) : null}
        </div>
        <div className={styles.messageStyle}>{message}</div>
        <div className={styles.buttonFrame}>
          <Button
            variant="cancel"
            width={title === "Achievement Unlocked!" ? "full" : "normal"}
            onClick={() => {
              setShowModal(false);
            }}
          >
            Close
          </Button>
          {title === "Achievement Unlocked!" ? null : (
            <Button
              variant="flexible"
              width="normal"
              id="go-to-currentObjective-Modal"
              onClick={() => {
                setBlinkState2(true);
                setShowModal(false);
              }}
            >
              {
                statePop === "premium"
                  ? buttonText
                  : ` ${
                      isMobile
                        ? `Go to ${buttonText}`
                        : `Go to current ${buttonText}`
                    } `
                // ? buttonText : ``
                // : ` Go to current ${buttonText}`
              }
            </Button>
          )}
        </div>
      </div>
    </Backdrop>
  );
}

export default LearningObjectiveModal;
