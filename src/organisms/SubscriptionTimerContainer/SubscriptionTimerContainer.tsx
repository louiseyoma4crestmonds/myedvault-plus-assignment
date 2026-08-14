import React, { useRef } from "react";
// import { useOnClickOutside } from "usehooks-ts";

import CloseButton from "../../atoms/CloseButton";

import Backdrop from "../../molecules/Backdrop";
import { SubscriptionTimerProps } from "./SubscriptionTimerContainer.types";
import styles from "./SubscriptionTimerContainer.module.css";

function SubscriptionTimerContainer(
  props: SubscriptionTimerProps
): JSX.Element {
  const {
    // packageOptionData,
    // crestBalance,
    // setCrestBalance,
    closeModal,
    // getTimer,
    // userToken,
    // userEmail,
    // refreshPage,
  } = props;

  // const [checkIsVisible, setCheckVisible] = useState([false, false]);
  // const [frameBorder, setFrameBorder] = useState(["", ""]);
  // const [bankOptionFrameBorder, setBankOptionFrameBorder] = useState(["", ""]);
  // const [bankOptionCheckIsVisible, setBankOptionCheckVisible] = useState([
  //   false,
  //   false,
  // ]);
  // const [displayCrestcoinPage, setDisplayCrestcoinPage] = useState(true);
  // const [showTab, setShowTab] = useState(true);
  // const [isActive, setActive] = useState(true);
  // const [transactionCompleted, setTransactionCompleted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // useOnClickOutside(dropdownRef, () => {
  //   if (transactionCompleted === true) {
  //     closeModal();
  //   }
  // });

  return (
    <Backdrop>
      <div className={styles.frame} ref={dropdownRef}>
        <div className={styles.innerFrame}>
          <div className={styles.bottonArea}>
            <CloseButton onclick={closeModal} />
          </div>
          <div className={styles.frameBackground}>Crestcoins</div>
        </div>
      </div>
    </Backdrop>
  );
}
export default SubscriptionTimerContainer;
