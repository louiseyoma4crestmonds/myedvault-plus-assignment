import React, { useEffect, useState } from "react";
import LearnerUploadSubmission from "@/organisms/LearnerUploadSubmission";
import LearnerUploadFileSubmission from "@/organisms/LearnerUploadFileSubmission";
import UploadingFileModal from "@/organisms/UploadingFileModal";
import SavingModal from "@/molecules/SavingModal";
import SuccessModal from "@/molecules/SuccessModal";
import TickIcon from "@/atoms/TickIcon";
import UrlSelected from "@/molecules/UrlSelected";
import { AssignmentUploadModalsProps } from "./AssignmentUploadModals.types";
import styles from "./AssignmentUploadModals.module.css";

export default function AssignmentUploadModals({
  showUploadModal,
  showFileUploadModal,
  showUploadingModal,
  showSavingModal,
  showSuccessModal,
  assignmentId,
  onCloseUpload,
  onBackToUpload,
  onFileUploadClick,
  onBackToUploadFromFile,
  onFileUploadSubmit,
  onCloseSuccessModal,
  onUrlSubmit,
  onUrlUploadClick,
  onUploadProgressComplete,
  uploadComplete = false,
  onUploadBackendComplete,
  submittedUrl = null,
  showUrlSelectedModal = false,
}: AssignmentUploadModalsProps): JSX.Element {
  const [uploadingName, setUploadingName] = useState<string>("");

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<File | null>;
      const file = ce.detail || null;
      if (file?.name) {
        setUploadingName(file.name);
      }
    };
    window.addEventListener(
      "assignment-file-selected",
      handler as EventListener
    );
    return () => {
      window.removeEventListener(
        "assignment-file-selected",
        handler as EventListener
      );
    };
  }, []);

  useEffect(() => {
    if (submittedUrl) {
      setUploadingName(submittedUrl);
    }
  }, [submittedUrl]);
  return (
    <>
      {/* Upload Modal */}
      {showUploadModal && (
        <div className={styles.style1}>
          <LearnerUploadSubmission
            assignmentId={assignmentId as number}
            onFileUploadClick={onFileUploadClick}
            onUrlSubmit={onUrlSubmit}
            onClose={onCloseUpload}
            initialUrl={submittedUrl || ""}
          />
        </div>
      )}

      {/* File Upload Modal */}
      {showFileUploadModal && (
        <div className={styles.style2}>
          <LearnerUploadFileSubmission
            onBackClick={onBackToUploadFromFile || (() => {})}
            onSubmitClick={onFileUploadSubmit}
            assignmentId={assignmentId ?? null}
            onUploadBackendComplete={onUploadBackendComplete}
            onClose={onCloseUpload}
          />
        </div>
      )}

      {/* URL Selected Modal - Show after URL is submitted */}
      {/* URL Selected Modal check: {
        showUrlSelectedModal,
        submittedUrl,
      } */}
      {showUrlSelectedModal && submittedUrl && (
        <div className={styles.style3}>
          <UrlSelected
            url={submittedUrl}
            assignmentId={assignmentId ?? null}
            onBackClick={onBackToUpload}
            onUploadClick={() => {
              onUrlUploadClick?.();
            }}
            onUploadBackendComplete={onUploadBackendComplete}
            onClose={onCloseUpload}
          />
        </div>
      )}

      {/* Uploading File Modal */}
      {showUploadingModal && (
        <div className={styles.style4}>
          <UploadingFileModal
            complete={uploadComplete}
            onComplete={onUploadProgressComplete}
            fileName={uploadingName || undefined}
          />
        </div>
      )}

      {/* Saving Modal */}
      {showSavingModal && (
        <div className={styles.style5}>
          <SavingModal />
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <SuccessModal
          onClose={onCloseSuccessModal}
          icon={<TickIcon />}
          message="Assignment submitted successfully!"
        />
      )}
    </>
  );
}
