import { VidBackBtnProps } from "./VidBackBtn.types";
import styles from "./VidBackBtn.module.css";

function VidBackBtn(props: VidBackBtnProps) {
  const { setDiv, setActiveTab } = props;

  const handleClick = () => {
    setActiveTab("tab1");
    // activeTab
    setDiv("visible");
    console.log("clicking");
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleClick}
      role="button"
      tabIndex={0}
      className={styles.VidHistoryBack}
    >
      {" "}
      Back
    </div>
  );
}

export default VidBackBtn;
