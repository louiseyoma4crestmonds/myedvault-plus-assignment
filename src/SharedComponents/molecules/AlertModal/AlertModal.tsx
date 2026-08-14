import Image from "next/image";
import React, { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "@/admin/molecules/Backdrop";
import Button from "@/admin/atoms/Button";
import styles from "./AlertModal.module.css";

type ActionVariant = "Message" | "Danger";

type AlertModalProps = {
  closeModal: () => void;
  featureTarget: ActionVariant;
  primaryAction: () => void;
  title: string;
  message: string;
};

function AlertModal(props: AlertModalProps): JSX.Element {
  const { closeModal, featureTarget, primaryAction, title, message } = props;

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    primaryAction();
  });

  //  console.log("action",action)
  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className={styles.topBottonArea}>
          <span
            className="cursor-pointer"
            onClick={() => {
              primaryAction();
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
          >
            <Image src={`/icons/close-circle.svg`} width={24} height={24} />
          </span>
        </div>
        <div className={styles.imageFrame}>
          <Image
            src={`/images/${
              featureTarget === "Message" ? "message-question" : "danger"
            }.svg`}
            width={96}
            height={96}
          />
        </div>
        <div className="flex justify-center text-[28px] text-[#262626] phone:text-base font-bold mt-6 ">
          {title}
        </div>

        <div className={styles.messageArea}>{message}</div>

        <div className={styles.bottomArea}>
          <Button
            variant="secondaryPrimaryTwo500"
            width={"normal"}
            onClick={() => {
              closeModal();
            }}
          >
            <p
              className={`${
                featureTarget === "Message" ? "px-8" : "px-4"
              } phone:w-full phone:text-center `}
            >
              {featureTarget === "Danger" ? "Discard Changes" : "Cancel"}
            </p>
          </Button>

          <Button
            variant="primaryPrimaryTwo500"
            width={"normal"}
            onClick={() => {
              primaryAction();
            }}
          >
            <p
              className={`${
                featureTarget === "Message" ? "px-8" : "px-4"
              }  phone:w-full phone:text-center`}
            >
              {featureTarget === "Danger" ? "Continue editing" : "Go to Course"}
            </p>
          </Button>
        </div>
      </div>
    </Backdrop>
  );
}

export default AlertModal;
