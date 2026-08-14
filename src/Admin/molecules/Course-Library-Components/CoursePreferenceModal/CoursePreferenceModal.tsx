import Router from "next/router";
import { useSession } from "next-auth/react";
// import { useOnClickOutside } from "usehooks-ts";
import { useState } from "react";
import CloseButton from "@/admin/atoms/CloseButton";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import Button from "@/admin/atoms/Button";
import Backdrop from "../../Backdrop";
import styles from "./CoursePreferenceModal.module.css";

type CoursePreferenceModalProp = {
  closeModal: (arg: boolean) => void;
  isMobile: boolean;
};

function CoursePreferenceModal(props: CoursePreferenceModalProp): JSX.Element {
  const { data: session } = useSession();
  const { closeModal, isMobile } = props;

  console.log(closeModal);
  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);
  const [radioWithModule, setRadioWithModule] = useState(false);
  const [radioTaskOnly, setRadioTaskOnly] = useState(false);

  const [colorSet, setColorSet] = useState(["#c2c2c2", "#c2c2c2"]);
  const [taskIsWithModule, setTaskIsWithModule] = useState(false);

  const [taskOnlyImages, setTaskOnlyImages] = useState(
    "inactiveTaskOnlyBook.svg"
  );
  const [taskWithModuleImages, setTaskWithModuleImages] = useState(
    "inactiveTaskWithModuleBook.svg"
  );

  const resetFocus = (index2: number) => {
    setTaskOnlyImages(
      index2 === 0 ? "activeTaskOnlyBook.svg" : "inactiveTaskOnlyBook.svg"
    );
    setTaskWithModuleImages(
      index2 === 1
        ? "activeTaskWithModuleBook.svg"
        : "inactiveTaskWithModuleBook.svg"
    );
    setColorSet(
      colorSet.map((x, index) => {
        if (index === index2) {
          return "#4856DD";
        }
        return "#c2c2c2";
      })
    );
  };

  const [disableValue, setDisableValue] = useState(true);
  const [activeBackground, setActiveBacground] = useState([
    "bg-none",
    "bg-none",
  ]);

  // const outerFrame = useRef<HTMLDivElement>(null);
  // useOnClickOutside(outerFrame, () => {
  //   Router.push("/admin-portal/course-library/course/course-modules");
  // });

  const handleChildClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
  };

  return (
    <Backdrop>
      <div
        className="w-full h-full flex justify-center items-center"
        onClick={() => {
          Router.push("/admin-portal/course-library/course/course-modules");
        }}
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
      >
        <div
          className={styles.frame}
          id="modulePrefrenceModal"
          onClick={handleChildClick}
          role="button"
          tabIndex={0}
          onKeyDown={() => {}}
        >
          {displayUpgradeModal && (
            <TrialAccountUpgradeModal
              closeButton={setDisplayUpgradeModal}
              isMobile={isMobile}
            />
          )}

          <div className={styles.innerFrameTop}>
            <div className={styles.titleBar}>
              <span className="text-[#3c3c3c] phone:text-base  text-2xl font-bold">
                Add Module Preference
              </span>
              <span>
                <CloseButton
                  onclick={() => {
                    // localStorage.clear();
                    // Router.push("/admin-portal/course-library/all-courses");
                    Router.push(
                      "/admin-portal/course-library/course/course-modules"
                    );
                  }}
                />
              </span>
            </div>

            <div className="w-full py-12 ">
              <div className="text-[#555555] text-base phone:text-sm font-normal font-['GT Walsheim Pro'] leading-normal">
                Please select your preferred module model:
              </div>

              <div
                className={`w-full h-[110px] px-6 phone:h-[100px] ${activeBackground[0]} cursor-pointer p-6 phone:p-4 mt-6 rounded-lg border border-[${colorSet[0]}] justify-start items-center gap-6 inline-flex`}
                onClick={() => {
                  setDisableValue(false);
                  resetFocus(0);
                  setTaskIsWithModule(false);
                  setRadioWithModule(false);
                  setRadioTaskOnly(true);
                  setActiveBacground(["bg-neutral-50", "bg-none"]);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                id="moduleOnlyPrefferenceSelect"
              >
                <div className="grow shrink basis-0 h-[62px] justify-start items-center gap-6 flex">
                  <div className="w-12 h-12 phone:w-8 phone:h-8 justify-center items-center flex">
                    <img
                      src={`/icons/${taskOnlyImages}`}
                      alt="task only"
                      className="w-12 h-12 phone:w-8 phone:h-8"
                    />
                  </div>

                  <div className="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex">
                    <div className="self-stretch text-neutral-800 text-xl phone:text-base font-medium ">
                      Module Only
                    </div>
                    <div className="self-stretch text-[#7b7b7b] text-base phone:text-xs font-normal ">
                      This indicates a learning module without task
                    </div>
                  </div>
                </div>
                <div className="w-8 h-8 relative">
                  <input
                    type="radio"
                    name="task"
                    checked={radioTaskOnly}
                    className={`w-8 h-8 phone:w-6 phone:h-6 accent-[#4856DD] border-[${colorSet[1]}]`}
                  />
                </div>
              </div>

              <div
                className={`w-full h-[110px] px-6 phone:h-[100px] ${activeBackground[1]} cursor-pointer p-6 phone:p-4 mt-6 rounded-lg border border-[${colorSet[1]}] justify-start items-center gap-6 inline-flex`}
                onClick={() => {
                  setDisableValue(false);
                  resetFocus(1);
                  setTaskIsWithModule(true);
                  setRadioWithModule(true);
                  setRadioTaskOnly(false);
                  setActiveBacground(["bg-none", "bg-neutral-50"]);
                }}
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
                id="moduleWithTaskPrefferenceSelect"
              >
                <div className="grow shrink basis-0 h-[62px] justify-start items-center gap-6 flex">
                  <div className="w-12 h-12 phone:w-8 phone:h-8 justify-center items-center flex">
                    <img
                      src={`/icons/${taskWithModuleImages}`}
                      alt="module with task"
                      className="w-12 h-12 phone:w-8 phone:h-8"
                    />
                  </div>

                  <div className="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex">
                    <div className="self-stretch text-neutral-800 text-xl phone:text-base font-medium ">
                      Module with Tasks
                    </div>
                    <div className="self-stretch text-[#7b7b7b] text-base phone:text-xs font-normal ">
                      This indicates a learning module with tasks
                    </div>
                  </div>
                </div>

                <div className="w-8 h-8 relative">
                  <input
                    type="radio"
                    name="task"
                    checked={radioWithModule}
                    className={`w-8 h-8 phone:w-6 phone:h-6 accent-[#4856DD] border-[${colorSet[1]}]`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-24 px-12  py-8 phone:pb-2 phone:gap-2 phone:px-4 border-t flex justify-end phone:justify-start phone:flex-col-reverse phone:mb-4 items-center">
            <div className="mr-2 phone:w-full phone:mr-0">
              <Button
                variant="secondaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  localStorage.clear();
                  Router.push("/admin-portal/course-library/all-courses");
                }}
              >
                <p className="px-4 phone:text-center phone:w-full">Cancel</p>
              </Button>
            </div>
            <div className="phone:w-full">
              <Button
                variant="primaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                id="continue-with-preference"
                onClick={() => {
                  if (
                    Number(localStorage.getItem("taskSize")) >= 3 &&
                    session?.user.user.token.token.userData.data[0].user
                      .is_trial_account === true
                  ) {
                    setDisplayUpgradeModal(true);
                  } else {
                    localStorage.setItem(
                      "course-preference",
                      taskIsWithModule ? "withModule" : "taskOnly"
                    );

                    Router.push(
                      "/admin-portal/course-library/course/course-modules/create-module"
                    );
                  }
                }}
                disabled={disableValue}
              >
                <p className="px-4 phone:text-center phone:w-full">Continue</p>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default CoursePreferenceModal;
