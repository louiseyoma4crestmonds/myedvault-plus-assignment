import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import styles from "./LearnerFileUpload.module.css";
import { FileUploadProps } from "./LearnerFileUpload.types";

export default function LearnerFileUpload({ onUploadClick }: FileUploadProps) {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.contentWrapper}>
        <div className={styles.textGroup}>
          <div className={styles.titleWrapper}>
            <span className={styles.titleMain}>Upload file</span>
            <span className={styles.titleSecondary}> </span>
            <span className={styles.subtitle}>or drag and drop</span>
          </div>
          <div className={styles.fileInfoWrapper}>
            <span className={styles.fileInfoText}>
              (Just PDF, DOCX, PPT, XLS only)
            </span>
            <span className={styles.fileInfoHighlight}>
              Max. File Size: 5MB
            </span>
          </div>
        </div>

        <div className={styles.uploadButtonWrapper}>
          <ButtonWithoutFillColor
            dataCy="file-upload-button"
            imageSrc="/icons/uploadsubmission.svg"
            imageAlt="upload assignment answer"
            onClick={onUploadClick}
            className={styles.uploadButtonText}
            label="Upload Assignment"
          />
        </div>
      </div>
    </div>
  );
}
