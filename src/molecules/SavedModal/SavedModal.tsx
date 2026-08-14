import Image from "next/image";
import { useEffect } from "react";
import { SavedModalProps } from "./SavedModal.types";
import boxedRightTick from "../../../public/icons/boxedRightTick.svg";
import Modal from "../Modal";

function SavedModal(props: SavedModalProps) {
  let { showSavedModal = false } = props;
  // const { message = "" } = props;
  // const [showSavedModals, setShowSavedModals] = useState(false);
  // const [showMessage, setShowMessage] = useState(false);
  // hello world

  // useEffect(() => {
  //   if (showSavedModal) {
  //     setShowSavedModals(true);
  //     setTimeout(() => {
  //       setShowMessage(true);
  //     }, 200);
  //   }
  // }, [showSavedModal]);

  // Toggle Scroll behavior on modal open/close
  useEffect(() => {
    // Disable scrolling when any of the two modals are open
    if (showSavedModal) {
      document.body.style.overflow = "hidden";
    }
    // Enable scrolling when any of the two modals are closed
    if (!showSavedModal) {
      document.body.style.overflow = "unset";
    }
  });

  return (
    <Modal
      isOpen={showSavedModal}
      onClose={() => {
        showSavedModal = false;
      }}
    >
      <div className="w-[456px] phone:w-[330px] text-center py-16">
        <div>
          <Image src={boxedRightTick} />
        </div>
        {/* {showMessage ? <div>{message}</div> : <div />} */}
      </div>
    </Modal>
  );
}

export default SavedModal;
