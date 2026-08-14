"use client";

import { useEffect, useState } from "react";
import Router from "next/router";
import "react-quill/dist/quill.snow.css";

import CloseButton from "@/admin/atoms/CloseButton";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { UserInterface } from "@/admin/Contexts/context";
import CourseManagementFileUploader from "@/admin/organisms/CourseManagementFileUploader/CourseManagementFileUploader";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import {
  createNewCourse,
  updateCourseDetail,
} from "src/pages/api/course-manager";
import Backdrop from "../../Backdrop";

import styles from "./CreateCourseTitleModal.module.css";

type Variant = "Course-Manager" | "Course-Library";

type CreateCourseTitleModalProp = {
  ReactQuill: any;
  closeModal: (arg: boolean) => void;
  setProcessSuccessful: (arg: boolean) => void;
  setSaveAndAddAnother: (arg: boolean) => void;
  isMobile: boolean;
  userDetail: UserInterface;
  availableCourse: any;
  mode: string;
  page: string;
  setDisplayUpgradeModal: (arg: boolean) => void;
  targetApp: Variant;
};

function CreateCourseTitleModal(
  props: CreateCourseTitleModalProp
): JSX.Element {
  const {
    ReactQuill,
    closeModal,
    setProcessSuccessful,
    setSaveAndAddAnother,
    isMobile,
    userDetail,
    availableCourse,
    mode,
    page,
    setDisplayUpgradeModal,
    targetApp,
  } = props;

  const [uploadedFile, setUploadedFile] = useState<File>();

  const [disableValue, setDisableValue] = useState(true);
  const [content, setContent] = useState(
    mode === "Edit" ? availableCourse[0].description : ""
  );

  const initialContent = mode === "Edit" ? availableCourse[0].description : "";
  const initialTitle = mode === "Edit" ? availableCourse[0].title : "";

  const [courseTitle, setCourseTitle] = useState(
    mode === "Edit" ? availableCourse[0].title : ""
  );

  const [userGroup, setUserGroup] = useState([
    "User Experience Design",
    "Project Management",
    "Education & Training",
    "Data Science",
    "Artificial Intelligience",
  ]);
  const [courseTitleIsEmpty, setCourseTitleIsEmpty] = useState(false);
  // const [userGroupIsEmpty, setUserGroupIsEmpty] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [erroMessage, setErroMesage] = useState("");

  const checkTitle = () => {
    const titleSearchedValue =
      availableCourse.filter(
        (course: { title: any }) => course.title === courseTitle
      ).length > 0;
    return titleSearchedValue;
  };

  const saveAndAddTask = (addTask: boolean) => {
    if (checkTitle() && mode !== "Edit") {
      setErroMesage("This Course title exist");
    } else {
      setCourseTitleIsEmpty(false);
      setErroMesage("");

      setShowLoading(true);
      if (mode === "Edit") {
        updateCourseDetail(
          availableCourse[0].id,
          courseTitle,
          content,
          userDetail.userToken,
          ""
        ).then((updateResponse) => {
          setShowLoading(false);
          setProcessSuccessful(true);

          if (updateResponse.data.message === "Course Updated Successfully") {
            localStorage.setItem("courseTitle", courseTitle);

            if (addTask) {
              localStorage.setItem("currentAction", "addTask");
              localStorage.setItem("create-course", "stage-2");
            } else {
              localStorage.setItem("currentAction", "restart");
              localStorage.setItem("create-course", "stage-1");
            }
            setTimeout(() => {
              Router.push(
                {
                  pathname: "/admin-portal/course-manager/all-courses",
                },
                "/admin-portal/course-manager/all-courses"
              );
            }, 1300);
          }
        });
      } else {
        createNewCourse(
          courseTitle,
          userDetail.tenant_id,
          content,
          userDetail.userToken
        ).then((res) => {
          setShowLoading(false);
          //  console.log("Course response....",res)
          if (res?.data.message === "Maximum courses reached") {
            setDisplayUpgradeModal(true);
          } else if (res?.data.message === "Course created successfully") {
            localStorage.setItem("courseTitle", courseTitle);
            localStorage.setItem("courseId", res.data.course.id);
            closeModal(false);
            setSaveAndAddAnother(addTask);
            setProcessSuccessful(true);
            setTimeout(() => {
              if (addTask) {
                localStorage.setItem("currentAction", "addTask");
                localStorage.setItem("create-course", "stage-2");
              } else {
                localStorage.setItem("currentAction", "restart");
                localStorage.setItem("create-course", "stage-1");
              }

              if (page === "all-courses") {
                window.location.reload();
              } else {
                Router.push(
                  {
                    pathname: "/admin-portal/course-manager/all-courses",
                  },
                  "/admin-portal/course-manager/all-courses"
                );
              }
            }, 1300);
          } else {
            console.log(res);
          }
        });
      }
    }
  };

  const enableButtonState = () => {
    setDisableValue(courseTitle === initialTitle);
  };

  useEffect(() => {
    setDisableValue(content === initialContent);
  }, [content]);

  if (ReactQuill) {
    return (
      <Backdrop>
        {showLoading && (
          <div className="absolute w-full h-full flex justify-center items-center z-20">
            <LoadingState />
          </div>
        )}
        <div className={styles.frame}>
          <div className={styles.innerFrameTop}>
            <div className={styles.titleBar}>
              <span className="text-[#3c3c3c] text-2xl phone:text-base font-bold">
                {mode === "Edit" ? "Edit" : "Create"} Course
              </span>
              <span>
                <CloseButton
                  onclick={() => {
                    if (mode === "Edit") {
                      localStorage.setItem("currentAction", "restart");
                      Router.push(
                        {
                          pathname: "/admin-portal/course-manager/all-courses",
                        },
                        "/admin-portal/course-manager/all-courses"
                      );
                    } else {
                      closeModal(false);
                    }
                  }}
                />
              </span>
            </div>

            <div
              className={`w-full ${
                targetApp === "Course-Manager"
                  ? "  mt-16 mb-4 phone:mt-10"
                  : "mt-[32px]"
              }`}
            >
              <div className="w-[90%] phone:w-full ">
                <CrestAgileInput
                  variant="text"
                  height="medium"
                  width="full"
                  getInputedValue={setCourseTitle}
                  value={courseTitle}
                  label="Course Name"
                  required
                  isEmpty={courseTitleIsEmpty}
                  placeholder="Enter Course Name within 60 words"
                  actionCallBack={enableButtonState}
                  id="courseTitleid"
                  textLimit={60}
                  errMsg={erroMessage}
                />
              </div>
              <div className="w-[90%] phone:w-full flex justify-end pr-2 text-[#555555] text-lg font-normal">
                {`${courseTitle.length}/60`}
              </div>
            </div>

            {targetApp === "Course-Library" && (
              <div className="w-full flex flex-col mb-4">
                <div className="w-[90%] phone:w-full mb-[16px] ">
                  <CrestAgileInput
                    variant="select"
                    height="medium"
                    width="full"
                    getInputedValue={setUserGroup}
                    selectOptions={userGroup}
                    value={""}
                    label="User Group"
                    required
                    isEmpty={courseTitleIsEmpty}
                    placeholder="Select here ..."
                    actionCallBack={enableButtonState}
                    id="courseTitleid"
                    errMsg={erroMessage}
                  />
                </div>

                <CourseManagementFileUploader
                  type="image"
                  jpg
                  png
                  webp
                  maximumFileSize="10Mb"
                  uploadFile={setUploadedFile}
                  uploadedFileName={uploadedFile}
                  fileUploadSuccess={false}
                  deleteUploadFile={() => {}}
                  mode={mode === "New" ? "New" : "Edit"}
                  uploading={false}
                  progress={0}
                  timeLeft={0}
                  videoAlreadyUploaded={0}
                  // taskIdUpload={`task-file-upload${1 + moduleObject.length}`}
                />
              </div>
            )}

            <div className="w-full ">
              <div className="w-[90%] flex flex-col phone:w-full">
                <div className="font-semibold text-[#262626] text-base">
                  Course Overview{" "}
                  <span className="text-[#ff352d] text-base font-medium">
                    *
                  </span>
                </div>

                <ReactQuill
                  theme="snow"
                  className="custom-editor"
                  value={content}
                  onChange={setContent}
                  id="courseDescriptionId"
                />
              </div>
            </div>
          </div>

          <div className="w-full h-24 px-12 pt-4 pb-8 phone:pb-2 gap-2 phone:px-4 phone:gap-2 border-t mt-4 flex justify-end phone:justify-start phone:flex-col-reverse phone:my-4 items-center">
            <div className=" phone:w-full phone:mr-0 ">
              <Button
                variant="secondaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                disabled={disableValue}
                onClick={() => {
                  localStorage.setItem("saveNAddTask", "true");
                  saveAndAddTask(true);
                }}
                id="SaveCourseAndAddModuleButtonId"
              >
                <p className="px-4 phone:w-full phone:text-center ">
                  {mode === "Edit"
                    ? "Save Changes & Add Module"
                    : "Save & Add Module"}
                </p>
              </Button>
            </div>
            <div className=" phone:w-full phone:mr-0">
              <Button
                variant="primaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                disabled={disableValue}
                onClick={() => {
                  localStorage.setItem("saveNAddTask", "false");
                  saveAndAddTask(false);
                }}
                id="SaveCourseButtonId"
              >
                <p className="px-4 phone:w-full phone:text-center ">
                  {mode === "Edit" ? "Save Changes" : "Save"}
                </p>
              </Button>
            </div>
          </div>
        </div>
      </Backdrop>
    );
  }
  return (
    <Backdrop>
      <LoadingSpinner />
    </Backdrop>
  );
}

export default CreateCourseTitleModal;
