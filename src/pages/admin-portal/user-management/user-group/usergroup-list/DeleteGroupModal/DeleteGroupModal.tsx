// import { useRef } from "react";
import Image from "next/image";
// import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "@/admin/molecules/Backdrop";
import styles from "./DeleteGroupModal.module.css";

type Variant = "ModuleList" | "Learners" | "Courses";

export type DeleteModalPros = {
  setShowDeleteModal: (arg: boolean) => void;
  deleteCallBack: () => void;
  target: Variant;
};
function DeleteGroupModal(props: DeleteModalPros): JSX.Element {
  const { setShowDeleteModal, deleteCallBack, target } = props;

  // const outerFrame = useRef<HTMLDivElement>(null);

  // useOnClickOutside(outerFrame, () => {
  //   setShowDeleteModal(false);
  // });

  const handleChildClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
  };

  return (
    <Backdrop>
      <div
        className="w-full h-full flex justify-center items-center"
        onClick={() => {
          setShowDeleteModal(false);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
      >
        <div
          className={styles.frame}
          onClick={handleChildClick}
          role="button"
          tabIndex={0}
          onKeyDown={() => {}}
        >
          <div className={styles.titleArea}>
            <span
              className="cursor-pointer"
              onClick={() => {
                setShowDeleteModal(false);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <Image src="/icons/closeButton.svg" width={28} height={28} />
            </span>
          </div>
          <div className="w-full flex justify-center -mt-6">
            <Image
              src={`${
                target === "Learners" || target === "Courses"
                  ? "/icons/courseLibraryIcons/user-management/minus-cirlce.svg"
                  : "/images/trash.svg"
              }`}
              width={96}
              height={96}
            />
          </div>
          <div className="mt-6 text-xl font-bold text-[#262626] text-center px-6">
            {target === "Learners"
              ? "Are you sure you want to remove this Learner?"
              : target === "Courses"
              ? "Are you sure you want to remove this Course?"
              : "Are you sure you want to delete this User Group?"}
          </div>

          <div className="mt-6 text-base  text-[#262626] text-center px-8">
            {target === "Learners"
              ? "This action will move all content linked to this learner to the Unassigned User Group."
              : "All existing content associated with this user will be transferred to the Unassigned User Group."}
          </div>
          <div className="mt-8 flex justify-center phone:justify-between phone:w-full ">
            <div className="phone:w-1/2 mx-6 phone:mx-1 phone:h-4 phone:mb-2 hover:scale-105 phone:hover:scale-100 ease-in-out duration-300">
              <div
                className=" phone:w-full border border-[#818181] cursor-pointer py-2.5 rounded-md "
                onClick={() => {
                  setShowDeleteModal(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
              >
                <p className="px-8 phone:px-2 text-AW-gray103  text-center ">
                  No, Cancel
                </p>
              </div>
            </div>
            <div className="phone:w-1/2 phone:mx-1 ">
              <div
                className=" phone:w-full bg-[#FF2728] cursor-pointer py-2.5 rounded-md hover:scale-105 phone:hover:scale-100"
                id="deleteActionButton"
                onClick={() => {
                  deleteCallBack();
                }}
                tabIndex={0}
                onKeyDown={() => {}}
                role="button"
              >
                <p className="px-10 phone:px-2 text-crest-white  text-center ">
                  Yes,{" "}
                  {target === "Learners" || target === "Courses"
                    ? "Remove"
                    : "Delete"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default DeleteGroupModal;
