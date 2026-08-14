import Backdrop from "../Backdrop";
import { NoteModalProps } from "./NoteModal.types";
import styles from "./NoteModal.module.css";

function NoteModal(props: NoteModalProps) {
  const { children } = props;
  return (
    <Backdrop>
      <div className={styles.frame}>{children}</div>
    </Backdrop>
  );
}
export default NoteModal;
