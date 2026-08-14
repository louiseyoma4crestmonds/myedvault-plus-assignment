import styles from "./NavigationNotification.module.css";

function NavigationNotification(): JSX.Element {
  return (
    <span className={styles.frame}>
      <span className={styles.animateFrame} />
      <span className={styles.innerCircle}>
        {localStorage.getItem("numberOfDownload")}
      </span>
    </span>
  );
}
export default NavigationNotification;
