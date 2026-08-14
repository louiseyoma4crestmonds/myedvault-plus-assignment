import Image from "next/image";
import React, { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "@/admin/molecules/Backdrop";
import styles from "./ProcessSuccessfulModal.module.css";

type ActionVariant = "Saved" | "Deleted" | "Update" | "SaveCourse";

type SuccessfulModalProps = {
  closeModal: () => void;
  action: ActionVariant;
  /* eslint-disable-next-line */
  changesUpdate?: boolean;
  /* eslint-disable-next-line */
  saveNaddAnother?: boolean;
};

function ProcessSuccessfulModal(props: SuccessfulModalProps): JSX.Element {
  const { closeModal, action, changesUpdate, saveNaddAnother } = props;

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    closeModal();
  });

  //  console.log("action",action)
  return (
    <Backdrop>
      <div
        id="processSuccessfulModal"
        className={styles.frame}
        ref={outerFrame}
      >
        <div className="flex justify-center mt-16">
          <Image
            src="/images/tick-square.svg"
            width={96}
            height={96}
            alt="tick box"
          />
        </div>
        <div className="flex justify-center text-2xl phone:text-base font-bold mb-10 mt-6 mb-2">
          {action === "Saved"
            ? changesUpdate
              ? `Changes ${action} Successfully`
              : `${action} Successfully`
            : action === "Deleted"
            ? `${action} Successfully `
            : action === "SaveCourse"
            ? "Course Saved Successfully"
            : `Password Changed Successfully`}
        </div>
        {action === "SaveCourse" ? (
          <div className="w-full text-center text-[#555555] text-base phone:text-sm font-normal ">
            You can add module {saveNaddAnother ? "shortly" : "later"}
          </div>
        ) : null}
      </div>
    </Backdrop>
  );
}

export default ProcessSuccessfulModal;
