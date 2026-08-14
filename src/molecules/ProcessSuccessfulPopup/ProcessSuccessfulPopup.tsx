import Image from "next/image";
import { useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";

import PopBackdrop from "@/atoms/PopBackdrop";
import Button from "../../atoms/Buttons";
import styles from "./ProcessSuccessfulPopup.module.css";
import { ProcessSuccessfulProps } from "./ProcessSuccesfulPopup.types";

function ProcessSuccesfulPopup(props: ProcessSuccessfulProps): JSX.Element {
  const { closePopup, children, buttonFunction, closeModal, setCloseReceipt } =
    props;
  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    if (closeModal) {
      closeModal();
    }
  });

  return (
    <PopBackdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className={styles.centerImage}>
          <Image src="/images/tickRight.svg" width={80} height={80} />
        </div>
        <div className={styles.heading}>Payment Successful</div>
        <div className={styles.message}>{children}</div>
        <div className={styles.buttonArea}>
          {buttonFunction === "receipt" ? (
            <Button
              variant="primary"
              width="full"
              onClick={() => {
                if (setCloseReceipt) {
                  setCloseReceipt(true);
                }
                closePopup();
              }}
            >
              View Receipt
            </Button>
          ) : (
            <Button variant="primary" width="full" onClick={closePopup}>
              <p className="w-full" id="processSucessfulButton">
                Continue
              </p>
            </Button>
          )}
        </div>
      </div>
    </PopBackdrop>
  );
}
export default ProcessSuccesfulPopup;
