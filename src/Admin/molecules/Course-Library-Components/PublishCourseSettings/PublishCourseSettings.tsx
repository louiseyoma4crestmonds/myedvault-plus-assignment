"use client";

import { useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";

import CloseButton from "@/admin/atoms/CloseButton";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import SelectBoxWithCheckBox from "@/admin/atoms/SelectBoxWithCheckBox";
import ToolTip from "@/admin/atoms/ToolTip";
import Backdrop from "../../Backdrop";

import styles from "./PublishCourseSettings.module.css";

// type Variant = "Course-Manager" | "Course-Library";

type CreateCourseTitleModalProp = {
  availableGroups: any;
  closeModal: () => void;
  callBack: (arg: string) => void;
  estimatedTime: string;
  setEstimatedTime: (arg: string) => void;
  isMobile: boolean;
};

function PublishCourseSettings(props: CreateCourseTitleModalProp): JSX.Element {
  const {
    availableGroups,
    callBack,
    closeModal,
    estimatedTime,
    setEstimatedTime,
    isMobile,
  } = props;

  console.log(estimatedTime, setEstimatedTime);
  const [selectedOptions, setSelectedOptions] = useState<any>([]);
  // const [estimatedTime, setEstimatedTime] = useState("");

  // const [estimatedTimeIsEmpty, setEstimatedTimeIsEmpty] = useState(false);

  const [userGroupIsEmpty, setUserGroupIsEmpty] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [erroMessage, setErroMesage] = useState("");
  const [displayGroupModal, setDisplayGroupModal] = useState(false);

  console.log(
    displayGroupModal,
    setUserGroupIsEmpty,
    setShowLoading,
    setErroMesage,
    erroMessage
  );

  // useEffect(() => {
  //   console.log("UUUUUUU",localStorage.getItem("course-duration"))
  //   setEstimatedTime(
  //     `${
  //       localStorage.getItem("course-duration") === null ||
  //       localStorage.getItem("course-duration") === undefined
  //         ? ""
  //         : localStorage.getItem("course-duration")
  //     }`
  //   );
  // }, []);

  useEffect(() => {
    if (
      localStorage.getItem("course-group") !== null &&
      localStorage.getItem("course-group") !== undefined
    ) {
      const groupValue: string | null = localStorage.getItem("course-group");
      setSelectedOptions(
        groupValue?.split(",")[0] !== "" ? groupValue?.split(",") : []
      );
    }
  }, []);

  // console.log("selected option", selectedOptions);

  return (
    <Backdrop>
      {showLoading && (
        <div className="absolute w-full h-full flex justify-center items-center z-20">
          <LoadingState />
        </div>
      )}
      <div className={styles.frame}>
        <div className={styles.innerFrame}>
          <div className={styles.titleBar}>
            <span className="text-[#3c3c3c] text-2xl phone:text-base font-bold">
              Course Publish Settings
            </span>
            <span>
              <CloseButton
                onclick={() => {
                  closeModal();
                }}
              />
            </span>
          </div>

          <div className="w-[90%]">
            <div className="font-medium text-[18px] text-[#262626]">
              Course User Group
            </div>
            <div className="text-[14px] text-[#7B7B7B]">
              Only selected users or groups will be able to view and engage with
              this course content.
            </div>
          </div>

          <div className="w-[90%] phone:w-full mb-[16px] ">
            <SelectBoxWithCheckBox
              selectedOptions={selectedOptions}
              setSelectedOptions={setSelectedOptions}
              availableOptions={availableGroups}
              userGroupIsEmpty={userGroupIsEmpty}
              setDisplayGroupModal={setDisplayGroupModal}
            />
          </div>

          <div className="w-[90%]">
            <div className="font-medium text-[18px] text-[#262626]">
              Estimated Time To Complete Course
            </div>
            <div className="text-[14px] text-[#7B7B7B]">
              This is not a compulsory time limit, However, its a suggested
              approximate time for the completion this Course
            </div>
          </div>

          <div className="w-[90%] phone:w-full mb-[16px] ">
            <div className="w-full phone:w-full phone:pr-0">
              <div>
                <span className="text-[#7B7B7B] font-medium text-[16px]">
                  Duration
                </span>{" "}
                <span className="text-[#7B7B7B]">(hh:mm:ss)</span>
                <span className="text-red-500"> *</span>
              </div>
              <div className="w-full relative h-[45px] flex items-center px-2 text-[#979797] border-[1px] border-[#DEDEDE] rounded-[4px]">
                {localStorage.getItem("newCourseDuration")}

                <div className="absolute right-3 top-[55%] -translate-y-1/2">
                  <ToolTip
                    content={
                      <div className="w-full flex flex-col justify-center">
                        <p className="font-medium">Course Duration</p>
                        <p className="mt-1 text-gray-600 ">
                          This indicates the time estimated to complete the
                          Course by the participants .
                        </p>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>

            {/* <DurationPicker
              setDuration={setEstimatedTime}
              duration={estimatedTime}
              name="coursehour"
              addToolTip
              toolTipTitle="Course Duration"
              toolTipContent="This indicates the time estimated to complete the Course by the participants "
            />  */}
          </div>
        </div>

        <div className="w-full h-24 px-12 pt-4 pb-8 phone:pb-2 gap-2 phone:px-4 phone:gap-2 border-t mt-4 flex justify-end phone:justify-start phone:flex-col-reverse phone:my-4 items-center">
          <div className=" phone:w-full phone:mr-0 ">
            <Button
              variant="secondaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              //   disabled={disableValue}
              onClick={() => {
                closeModal();
              }}
              //   id="SaveCourseAndAddModuleButtonId"
            >
              <p className="px-4 phone:w-full phone:text-center ">Back</p>
            </Button>
          </div>
          <div className=" phone:w-full phone:mr-0">
            <Button
              variant="primaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              onClick={() => {
                callBack(localStorage.getItem("newCourseDuration") || "");
              }}
              id="SaveCourseButtonId"
            >
              <p className="px-4 phone:w-full phone:text-center ">Complete</p>
            </Button>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default PublishCourseSettings;
