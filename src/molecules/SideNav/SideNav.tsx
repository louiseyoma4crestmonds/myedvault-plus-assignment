import FeatureTitle from "@/atoms/FeatureTitle";
import SideNavList from "@/atoms/SideNavList";
import styles from "./SideNav.module.css";

export default function SideNav(): JSX.Element {
  return (
    <div className={styles.sidenav1}>
      <div className={styles.sidenav2}>
        <div className={styles.sidenav3}>
          <FeatureTitle />

          <SideNavList />
        </div>
      </div>
    </div>
  );
}
