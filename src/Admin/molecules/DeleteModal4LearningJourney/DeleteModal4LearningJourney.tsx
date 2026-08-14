import { useRef } from "react";
import Image from "next/image";
import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "../Backdrop";
import styles from "./DeleteModal4LearningJourney.module.css";

type ActionType =
  | "Delete"
  | "Cancel"
  | "DeleteQuestion"
  | "DeleteModuleContent"
  | "DeleteModuleQuiz"
  | "DeleteFirstJourney"
  | "DeleteTask"
  | "DeleteTaskCreation"
  | "CancelTaskCreation"
  | "DeleteQuizQuestion"
  | "DeleteCourse";

export type DeleteModalPros = {
  setShowDeleteModal: (arg: boolean) => void;
  deleteCallBack: () => void;
  action: ActionType;
};
function DeleteModal4LearningJourney(props: DeleteModalPros): JSX.Element {
  const { setShowDeleteModal, deleteCallBack, action } = props;

  const handleDeleteCallBack = () => {
    deleteCallBack();
  };

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setShowDeleteModal(false);
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className={styles.titleArea}>
          <span
            className="cursor-pointer "
            onClick={() => {
              setShowDeleteModal(false);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={() => {}}
          >
            <Image
              src="/icons/close-circle.svg"
              width={28}
              height={28}
              alt="close button"
            />
          </span>
        </div>
        <div className="w-full flex justify-center -mt-6">
          {action === "Delete" ||
          action === "DeleteQuestion" ||
          action === "DeleteModuleContent" ||
          action === "DeleteModuleQuiz" ||
          action === "DeleteFirstJourney" ||
          action === "DeleteTask" ||
          action === "DeleteTaskCreation" ||
          action === "DeleteCourse" ||
          action === "DeleteQuizQuestion" ? (
            <img
              src="/images/trash.svg"
              alt="trash"
              className="w-[96px] h-[96px] phone:w-[64px] phone:h-[64px]"
            />
          ) : (
            <img
              src="/icons/cancel-circle.svg"
              alt="cancel"
              className="w-[96px] h-[96px] phone:w-[64px] phone:h-[64px]"
            />
          )}
        </div>
        {action === "Delete" && (
          <div className="mt-10 text-center text-neutral-800 text-2xl phone:text-[16px] font-bold font-['GT Walsheim Pro'] leading-9">
            Are you sure you want to delete this
            <br />
          </div>
        )}

        {action !== "Cancel" && action !== "CancelTaskCreation" && (
          <div className="mt-10 text-center text-neutral-800 text-2xl phone:text-[16px] font-bold ">
            Are you sure you want to delete this
            <br />
            {action === "DeleteTaskCreation" || action === "DeleteTask"
              ? "Module"
              : action === "DeleteQuestion"
              ? "Task question"
              : action === "DeleteQuizQuestion"
              ? "Quiz Question"
              : action === "DeleteModuleContent"
              ? "Task Content"
              : action === "DeleteModuleQuiz"
              ? "Task Quiz"
              : action === "DeleteCourse"
              ? "Course"
              : null}
            ?
          </div>
        )}

        {/* {action==="DeleteTaskCreation" &&
          (
            <div className="mt-10 text-center text-neutral-800 text-2xl font-bold font-['GT Walsheim Pro'] leading-9">
              Are you sure you want to delete this
              <br />
              Task ?
            </div>
          )
        } */}

        {action === "CancelTaskCreation" && (
          <div className="mt-10 text-center text-neutral-800 text-2xl  phone:text-lg font-bold font-['GT Walsheim Pro'] leading-9">
            Are you sure you want to cancel this
            <br />
            Module creation?
          </div>
        )}

        {action !== "DeleteQuestion" &&
        action !== "DeleteModuleContent" &&
        action !== "DeleteModuleQuiz" ? (
          <div className="w-full text-center mt-4 text-neutral-500 text-base phone:text-[14px] font-normal font-['GT Walsheim Pro'] leading-normal">
            All of the {action === "Cancel" ? "already created " : ""}
            content,{" "}
            {action === "Cancel" || action === "DeleteCourse"
              ? "related to"
              : "quiz and questions related"}
            <br />
            this {action === "DeleteCourse" ? "course" : "module"} will also be
            deleted
            {action === "DeleteCourse" ? " and it cannot be undone." : "."}
          </div>
        ) : (
          <div className="mt-4" />
        )}

        <div className="mt-8 flex justify-center phone:justify-between phone:w-full ">
          <div className="phone:w-1/2 mx-6 phone:mx-1 phone:h-4 phone:mb-2 phone:hover:scale-100 ease-in-out duration-300">
            <div
              className=" phone:w-full border border-[#818181] cursor-pointer py-3 rounded-md phone:hover:scale-100"
              onClick={() => {
                setShowDeleteModal(false);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <p className="px-8 phone:px-2 text-AW-gray103  text-center ">
                {action === "Cancel" || "CancelTaskCreation"
                  ? "No, Continue"
                  : "No, Cancel"}
              </p>
            </div>
          </div>
          <div className="phone:w-1/2 phone:mx-1 ">
            <div
              className=" phone:w-full bg-[#FF2728] cursor-pointer py-3 rounded-md  phone:hover:scale-100"
              id="deleteActionButton"
              onClick={() => {
                handleDeleteCallBack();
              }}
              tabIndex={0}
              onKeyDown={() => {}}
              role="button"
            >
              <p className="px-8 phone:px-2 text-crest-white  text-center ">
                {action === "Cancel" || action === "CancelTaskCreation"
                  ? "Yes, Cancel"
                  : "Yes, Delete"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default DeleteModal4LearningJourney;
