"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import CreateCourseTitleModal from "../CreateCourseTitleModal";
import GetStartedModal from "../GetStartedModal";
import Backdrop from "../../Backdrop";
import styles from "./CreateCourseBackground.module.css";

type LearningObjectiveBackgroundProps = {
  isMobile: boolean;
  userDetail: any;
  availableCourses: any;
  mode: string;
};

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function CreateCourseBackground(
  props: LearningObjectiveBackgroundProps
): JSX.Element {
  const { isMobile, userDetail, availableCourses, mode } = props;

  const [displayCreateCourseModal, setDisplayCreateCourseModal] = useState(
    mode === "Edit"
  );

  useEffect(() => {
    if (localStorage.getItem("create-course") === "stage-2") {
      setDisplayCreateCourseModal(true);
    }
  }, []);

  const [processSuccessful, setProcessSuccessful] = useState(false);
  const [displayLoading] = useState(false);
  const [saveNaddAnother, setSaveAndAddAnother] = useState(false);

  const [displayTrialModal, setDisplayTrialModal] = useState(false);

  const closeProcessSuccessful = () => {
    setProcessSuccessful(false);
  };

  return (
    <div className={styles.frame}>
      {displayLoading && (
        <Backdrop>
          <LoadingState />
        </Backdrop>
      )}
      {displayTrialModal && (
        <TrialAccountUpgradeModal
          closeButton={setDisplayTrialModal}
          isMobile={isMobile}
        />
      )}
      {displayCreateCourseModal &&
        (ReactQuill !== null || ReactQuill !== undefined) && (
          <CreateCourseTitleModal
            ReactQuill={ReactQuill}
            closeModal={setDisplayCreateCourseModal}
            setProcessSuccessful={setProcessSuccessful}
            setSaveAndAddAnother={setSaveAndAddAnother}
            isMobile={isMobile}
            userDetail={userDetail}
            availableCourse={availableCourses}
            mode={mode}
            page="create-course"
            setDisplayUpgradeModal={setDisplayTrialModal}
            targetApp="Course-Manager"
          />
        )}
      {processSuccessful && (
        <ProcessSuccessfulModal
          closeModal={closeProcessSuccessful}
          action={"SaveCourse"}
          saveNaddAnother={saveNaddAnother}
        />
      )}

      <div className={styles.mainPane}>
        <div className={styles.mainContent}>
          <GetStartedModal
            setDisplayCreateCourseModal={setDisplayCreateCourseModal}
          />
        </div>
      </div>
    </div>
  );
}

export default CreateCourseBackground;
