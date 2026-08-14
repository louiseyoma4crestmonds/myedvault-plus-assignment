import Image from "next/image";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import { submitAssignment } from "../../services/apiCalls/assignment";
import { UrlSelectedProps } from "./UrlSelected.types";
import styles from "./UrlSelected.module.css";

export default function UrlSelected({
  url = "https://msvisio.com/user-flow/2345?/",
  assignmentId,
  onBackClick,
  onUploadClick,
  onUploadBackendComplete,
  onClose,
}: UrlSelectedProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>Upload URL Submission</div>
        </div>
        {onClose && (
          <div
            className={styles.style5}
            onClick={onClose}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onClose();
            }}
          >
            <Image width={24} height={24} alt="Close" src="/icons/x.svg" />
          </div>
        )}
      </div>
      <div className={styles.style6} />
      <div className={styles.style7}>
        <div className={styles.style8}>
          <div className={styles.style9}>
            <div className={styles.style10}>URL</div>
            <div className={styles.style11}>
              <div className={styles.style12}>{url}</div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.style13} />
      <div className={styles.style14}>
        <ButtonWithoutFillColor
          className={styles.style15}
          label="Back"
          onClick={() => {
            // Back button clicked
            onBackClick?.();
          }}
        />
        <ButtonWithoutFillColor
          dataCy="upload-button"
          className={styles.style16}
          label="Upload"
          onClick={async () => {
            try {
              // Transition UI first
              onUploadClick?.();
              // Then perform the API submission
              if (!url || !assignmentId) return;
              const token =
                sessionStorage.getItem("token") ||
                localStorage.getItem("token") ||
                "";
              if (!token) return;
              await submitAssignment(assignmentId, token, { url_text: url });
              // tell uploading modal to finish to 100%
              onUploadBackendComplete?.();
            } catch (e) {
              // URL submission failed
            }
          }}
        />
      </div>
    </div>
  );
}
