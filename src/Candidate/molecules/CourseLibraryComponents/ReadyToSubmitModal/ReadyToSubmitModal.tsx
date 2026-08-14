import { useRef } from "react";
import Image from "next/image";
import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "@/admin/molecules/Backdrop";
import Button from "src/Candidate/atoms/Button";
import styles from "./ReadyToSubmitModal.module.css";

type ReadyToSubmitModalProps = {
  closeModal: (arg: boolean) => void;
  callBack: (result: any[] | NewObjectType) => void;
  ob: NewObjectType;
};
interface NewObjectType {
  [key: number]: string;
}

function ReadyToSubmitModal(props: ReadyToSubmitModalProps): JSX.Element {
  const { closeModal, callBack, ob } = props;

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    closeModal(false);
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className="w-full flex justify-end">
          <span
            onClick={() => {
              closeModal(false);
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            className="cursor-pointer"
          >
            <Image
              src="/icons/close-circle.svg"
              width={24}
              height={24}
              alt="closeBtn"
            />
          </span>
        </div>

        <div className="w-full flex justify-center mt-4">
          <Image
            src="/icons/courseLibraryIcons/QuizIcon/submitIcon.svg"
            width={84}
            height={84}
            alt="submit"
          />
        </div>

        <div className="w-full flex justify-center mt-4 flex flex-col">
          <div className="w-full text-center font-bold text-[28px] leading-[100%] text-[#262626]">
            Ready to submit?
          </div>
          <div className="w-full flex justify-center">
            <div className="w-[354px] text-[20px] leading-[100%] text-[#7B7B7B] text-center">
              Are you sure you want to submit your quiz now
            </div>
          </div>
        </div>

        <div className="w-full h-[48px] flex justify-center gap-x-4 mt-10">
          <Button
            variant="secondaryBlackFrame"
            onClick={() => {
              closeModal(false);
            }}
          >
            <span className="px-8 text-[16px]">Cancel</span>
          </Button>
          <Button
            variant="quizPrimaryBlue500"
            onClick={() => {
              callBack(ob);
            }}
            id="ReadyToSubmitBtn"
          >
            <span className="px-8 text-[16px]">Submit</span>
          </Button>
        </div>
      </div>
    </Backdrop>
  );
}

export default ReadyToSubmitModal;
