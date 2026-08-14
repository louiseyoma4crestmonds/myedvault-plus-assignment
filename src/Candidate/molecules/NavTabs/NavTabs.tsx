import Image from "next/image";
import { NavTabsProps } from "./NavTabs.types";
import styles from "./NavTabs.module.css";

function NavTabs(props: NavTabsProps) {
  const {
    id,
    activeTab,
    setActiveTab,
    image1,
    image2,
    title,
    desc,
    setDisplayObjectivePage,
    setDisplayOverviewPage,
  } = props;

  const handleClick = () => {
    setActiveTab(id);
    if (id === "tab1") {
      localStorage.setItem("objectiveState", "overview");
      setDisplayObjectivePage(false);
      setDisplayOverviewPage(true);
    } else if (id === "tab2") {
      localStorage.setItem("objectiveState", "objective");
      setDisplayObjectivePage(true);
      setDisplayOverviewPage(false);
    } else if (id === "tab3") {
      localStorage.setItem("objectiveState", "extraQuiz");
      setDisplayObjectivePage(false);
      setDisplayOverviewPage(false);
    }
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={() => {}}
      role="button"
      id={id}
      tabIndex={0}
      className={` ${
        activeTab === id
          ? `${styles.activeNavTabs}`
          : `${styles.notActiveNavTabs}`
      }  `}
    >
      {activeTab === id ? (
        <div className={styles.NavTabsDiv}>
          <div>
            {" "}
            <Image src={image1} alt="title image" />
          </div>
          <div>
            {" "}
            <p className={styles.NavTabsTitle}>{title} </p>
            <span className={styles.NavTabsDesc}>{desc} </span>
          </div>
        </div>
      ) : (
        <div className={styles.NavTabsDiv}>
          <div>
            {" "}
            <Image src={image2} alt="tab" />
          </div>
          <div>
            {" "}
            <p className={styles.NavTabsTitle}>{title} </p>
            <span className={styles.NavTabsDesc}>{desc} </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default NavTabs;
