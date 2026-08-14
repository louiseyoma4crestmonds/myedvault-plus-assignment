import { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "@/admin/molecules/Backdrop";
import styles from "./SelectLearningObjectiveFormatModal.module.css";

type SelectLearningObjectiveFormatModalProps = {
  closeModal: (arg: boolean) => void;
  actionCallBack: (arg: string) => void;
};

function SelectLearningObjectiveFormatModal(
  props: SelectLearningObjectiveFormatModalProps
): JSX.Element {
  const { closeModal, actionCallBack } = props;

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    closeModal(false);
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className={styles.titleBar}>
          <span className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
            Select Learning Objective Format
          </span>
          <span
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            onClick={() => {
              closeModal(false);
            }}
          >
            <img
              src="/icons/close-circle.svg"
              alt="close"
              width={24}
              height={24}
              className="cursor-pointer"
            />
          </span>
        </div>

        <div className="w-full h-[90%] flex items-center px-20 justify-between">
          <div
            className="w-[354px]  cursor-pointer flex flex-col p-6 rounded-lg border border-[#7b7b7b] "
            tabIndex={0}
            onKeyDown={() => {}}
            role="button"
            onClick={() => {
              actionCallBack("FIRST");
              closeModal(false);
            }}
          >
            <div className="w-full h-12 ">
              <img
                src="/icons/firstJourneyIcon.svg"
                className="w-12 h-12"
                alt="first journey"
              />
            </div>
            <div className=" w-full mt-6">
              <div className="text-neutral-800 text-xl font-medium font-['GT Walsheim Pro'] leading-[30px]">
                First Learning Journey
              </div>
              <div className="text-[#7b7b7b] text-base font-normal font-['GT Walsheim Pro'] leading-normal">
                This indicates a learning journey without modules
              </div>
            </div>
          </div>

          <div
            className="w-[354px]  cursor-pointer flex flex-col p-6 rounded-lg border border-[#7b7b7b] "
            tabIndex={0}
            onKeyDown={() => {}}
            role="button"
            onClick={() => {
              actionCallBack("SPECIFIC");
              closeModal(false);
            }}
          >
            <div className="w-full h-12 ">
              <img
                src="/images/specificJourneyIcon.svg"
                className="w-12 h-12"
                alt="specific journey"
              />
            </div>
            <div className=" w-full mt-6">
              <div className="text-neutral-800 text-xl font-medium font-['GT Walsheim Pro'] leading-[30px]">
                Specific Learning Journey
              </div>
              <div className="text-[#7b7b7b] text-base font-normal font-['GT Walsheim Pro'] leading-normal">
                This indicates a learning journey with modules
              </div>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default SelectLearningObjectiveFormatModal;
