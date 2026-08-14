import Image from "next/image";

import { useState } from "react";
import { SubscriptionTabAreaPros } from "./SubscriptionTab.types";
import styles from "./SubscriptionTab.module.css";

function SubscriptionTab(props: SubscriptionTabAreaPros): JSX.Element {
  const { setDisplayCrestcoinPage, setActive, isActive, title } = props;

  const [stateValue, setStateValue] = useState(isActive);
  const [roundEdge, setRoundEdge] = useState("rounded-tl-lg");
  return (
    <div
      className={styles.frame}
      role="button"
      tabIndex={0}
      onKeyDown={() => {}}
      onClick={() => {
        if (stateValue === true) {
          setRoundEdge("rounded-tl-lg");
          setDisplayCrestcoinPage(true);
          setActive(true);
          setStateValue(true);
        } else if (stateValue === false) {
          setRoundEdge("rounded-tr-lg");
          setDisplayCrestcoinPage(false);
          setActive(false);
          setStateValue(false);
        }
      }}
    >
      {isActive ? (
        <div className={`${styles.activeFrame} ${roundEdge}`}>
          <div className={styles.tabFrame}>
            <div className={styles.activeImageArea}>
              <Image
                src="/images/active.svg"
                width={40}
                height={40}
                alt="active"
              />
            </div>
            <div className={styles.activeTitle}>{title}</div>
          </div>
        </div>
      ) : (
        <div className={styles.inActiveFrame}>
          <div className={styles.tabFrame}>
            <div className={styles.inactiveImageArea}>
              <Image
                src="/images/inactive.svg"
                width={40}
                height={40}
                alt="inactive"
              />
            </div>
            <div className={styles.inactiveTitle}>{title}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SubscriptionTab;
