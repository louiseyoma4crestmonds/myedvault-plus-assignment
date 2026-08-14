// import HomeNoAction from "../HomeNoAction";
import RecentAction from "../RecentAction";
import styles from "./Home.module.css";

function Home(): JSX.Element {
  return (
    <div className={styles.frame}>
      <div className={styles.pageTitle}>Recent Actions</div>
      <div className={styles.innerFrame}>
        {
          //   <HomeNoAction />

          <RecentAction />
        }
      </div>
    </div>
  );
}
export default Home;
