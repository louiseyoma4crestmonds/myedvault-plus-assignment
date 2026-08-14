import Image from "next/image";
import styles from "./HomeNoAction.module.css";

function HomeNoAction(): JSX.Element {
  return (
    <div className={styles.frame}>
      <Image
        src="/images/HomePageImage.png"
        width={428}
        height={388}
        alt="home"
      />
    </div>
  );
}

export default HomeNoAction;
