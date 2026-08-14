import React from "react";
import Button from "../../atoms/Button";
import Backdrop from "../Backdrop";
import { DeleteMessageConfirmationProps } from "./DeleteMessageConfirmation.types";
import styles from "./DeleteMessageConfirmation.module.css";

function AuthenticationModal(
  props: DeleteMessageConfirmationProps
): JSX.Element {
  const { id, closeModal, onDeleteCallback } = props;

  // const imageURL2 = "/icons/DeleteMessageIcon.svg";

  return (
    <Backdrop closeModal={closeModal}>
      <div className={styles.frame}>
        {/* <div className={styles.closeButtonArea}>
          <CloseButton onclick={closeModal} />
        </div> */}
        {/* <div className={styles.modelImageFrame}>
          <Image
            src={imageURL2}
            alt="Delete Message"
            className={styles.buttonFrame}
            width={84}
            height={84}
            onClick={() => {
              closeModal();
            }}
          />
        </div> */}
        <div className={styles.heading}>Note Deletion Confirmation</div>
        <div className={styles.message}>
          <div>Are you sure you want to proceed with deleting the note?</div>
          {/* <div>
            When you delete a note, it will be moved to the “Deleted Notes”
            section for a retention period of 30 days before being permanently
            removed. Are you sure you want to proceed with deleting the note?
          </div> */}
        </div>
        <div className={styles.buttonArea}>
          <div className={styles.buttonFrame2}>
            <Button
              variant="primaryPrimaryTwo500"
              onClick={() => {
                closeModal();
              }}
            >
              <p className="px-8 phone:px-4 ">Cancel</p>
            </Button>
          </div>
          <div className={styles.buttonFrame2}>
            <Button
              variant="primaryPrimaryTwo500"
              onClick={() => {
                onDeleteCallback(id);
              }}
            >
              <p className="px-6 phone:px-2 ">Delete Note</p>
            </Button>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}
export default AuthenticationModal;
