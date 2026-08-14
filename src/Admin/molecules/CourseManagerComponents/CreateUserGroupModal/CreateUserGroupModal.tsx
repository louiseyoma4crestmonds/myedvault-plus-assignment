"use client";

import { useEffect, useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Router from "next/router";
import "react-quill/dist/quill.snow.css";

import CloseButton from "@/admin/atoms/CloseButton";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import { createNewUserGroup, updateUserGroup } from "src/pages/api/user";
import Backdrop from "../../Backdrop";

import styles from "./CreateUserGroupModal.module.css";

type TargetVariant = "page" | "modal";

type CreateCourseTitleModalProp = {
  ReactQuill: any;
  isMobile: boolean;
  token: string;
  availableGroup: any;
  mode: string;
  target: TargetVariant;
  setDisplayModal: (arg: boolean) => void;
  callBack: () => void;
};

function CreateUserGroupModal(props: CreateCourseTitleModalProp): JSX.Element {
  const {
    ReactQuill,
    isMobile,
    token,
    availableGroup,
    mode,
    target,
    setDisplayModal,
    callBack,
  } = props;

  const [disableValue, setDisableValue] = useState(true);
  const [content, setContent] = useState(
    mode === "Edit" ? availableGroup[0].description : ""
  );
  const [displaySuccessful, setDisplaySuccessful] = useState(false);
  const initialContent = mode === "Edit" ? availableGroup[0].description : "";
  const initialTitle = mode === "Edit" ? availableGroup[0].title : "";

  const [userGroup, setUserGroup] = useState(
    mode === "Edit" ? availableGroup[0].title : ""
  );

  const [courseTitleIsEmpty] = useState(false);
  // const [userGroupIsEmpty, setUserGroupIsEmpty] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [erroMessage, setErroMesage] = useState("");

  useEffect(() => {
    if (mode === "Edit") {
      const selectedUserGroup = availableGroup.filter(
        (group: any) => group.id === Number(localStorage.getItem("groupId"))
      );
      setUserGroup(selectedUserGroup[0].title);
      setContent(selectedUserGroup[0].description);
    }
  }, []);

  const checkTitle = () => {
    const titleSearchedValue =
      availableGroup.filter(
        (course: { title: any }) => course.title === userGroup
      ).length > 0 || userGroup === "All Groups";
    return titleSearchedValue;
  };

  const handleCloseProcess = () => [];
  const enableButtonState = () => {
    setDisableValue(userGroup === initialTitle);
  };

  useEffect(() => {
    setDisableValue(content === initialContent);
  }, [content]);

  const CreateUserGroup = () => {
    if (checkTitle()) {
      setErroMesage("This group title already exist");
    } else {
      setShowLoading(true);

      if (mode === "New") {
        createNewUserGroup(userGroup, content, token).then(() => {
          setShowLoading(false);
          setDisplaySuccessful(true);

          setTimeout(() => {
            setDisplaySuccessful(false);
            callBack();
          }, 1300);
        });
      } else {
        updateUserGroup(
          userGroup,
          content,
          Number(localStorage.getItem("groupId")),
          token
        ).then(() => {
          setShowLoading(false);
          setDisplaySuccessful(true);

          setTimeout(() => {
            setDisplaySuccessful(false);
            callBack();
          }, 1300);
        });
      }
    }
  };

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    if (target === "modal") {
      setDisplayModal(false);
    } else {
      Router.push(
        {
          pathname: "/admin-portal/user-management/user-group",
        },
        "/admin-portal/user-management/user-group"
      );
    }
  });

  if (ReactQuill) {
    return (
      <Backdrop>
        {showLoading && (
          <div className="absolute w-full h-full flex justify-center items-center z-20">
            <LoadingState />
          </div>
        )}

        {displaySuccessful && (
          <ProcessSuccessfulModal
            closeModal={handleCloseProcess}
            action={"Saved"}
          />
        )}

        <div className={styles.frame} ref={outerFrame}>
          <div className={styles.innerFrameTop}>
            <div className={styles.titleBar}>
              <span className="text-[#3c3c3c] text-2xl phone:text-base font-bold">
                {mode === "Edit" ? "Edit" : "Create"} Group
              </span>
              <span>
                <CloseButton
                  onclick={() => {
                    if (target === "modal") {
                      setDisplayModal(false);
                    } else {
                      Router.push(
                        {
                          pathname: "/admin-portal/user-management/user-group",
                        },
                        "/admin-portal/user-management/user-group"
                      );
                    }
                  }}
                />
              </span>
            </div>

            <div className={`w-full  mt-16 mb-4 phone:mt-10`}>
              <div className="w-[90%] phone:w-full ">
                <CrestAgileInput
                  variant="text"
                  height="medium"
                  width="full"
                  getInputedValue={setUserGroup}
                  value={userGroup}
                  label="Group Name"
                  required
                  isEmpty={courseTitleIsEmpty}
                  placeholder="Enter Group Name within 60 words"
                  actionCallBack={enableButtonState}
                  id="groupTitleid"
                  textLimit={60}
                  errMsg={erroMessage}
                />
              </div>
              <div className="w-[90%] phone:w-full flex justify-end pr-2 text-[#555555] text-lg font-normal">
                {`${userGroup.length}/60`}
              </div>
            </div>

            <div className="w-full ">
              <div className="w-[90%] flex flex-col phone:w-full">
                <div className="font-semibold text-[#262626] text-base">
                  Description{" "}
                  <span className="text-[#ff352d] text-base font-medium">
                    *
                  </span>
                </div>

                <ReactQuill
                  theme="snow"
                  className="custom-editor"
                  value={content}
                  onChange={setContent}
                  id="usergroup-description"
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
                  Router.push(
                    {
                      pathname: "/admin-portal/user-management/user-group",
                    },
                    "/admin-portal/user-management/user-group"
                  );
                }}
              >
                <p className="px-4 phone:w-full phone:text-center ">Cancel</p>
              </Button>
            </div>
            <div className=" phone:w-full phone:mr-0">
              <Button
                variant="primaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                disabled={disableValue}
                onClick={() => {
                  CreateUserGroup();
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

export default CreateUserGroupModal;
