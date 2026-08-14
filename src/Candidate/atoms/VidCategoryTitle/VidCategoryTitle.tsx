import { VidCategoryProps } from "./VidCategoryTitle.types";
import styles from "./VidCategoryTitle.module.css";

function VidCategoryTitle(props: VidCategoryProps) {
  const { children } = props;

  return (
    <div className={styles.VidCategoryTitleWrapper}>
      <div className={styles.VidCategoryTitleText}> {children} </div>
    </div>
  );
}

export default VidCategoryTitle;
