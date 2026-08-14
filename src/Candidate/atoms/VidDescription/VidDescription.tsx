import { VidDescriptionProps } from "./VidDescription.types";

import styles from "./VidDescription.module.css";

function VidDescription(props: VidDescriptionProps) {
  const { title, description } = props;
  return (
    <div className={styles.VidDescriptionWrapper}>
      <div className={styles.VidDescriptionTitle}> {title} </div>
      <div className={styles.VidDescriptionDes}> {description} </div>
    </div>
  );
}

export default VidDescription;
