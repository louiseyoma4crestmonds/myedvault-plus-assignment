import { useRef, useState } from "react";
import Router from "next/router";
import Moment from "react-moment";
import { useOnClickOutside } from "usehooks-ts";
import CheckBox from "@/sharedComponents/atoms/CourseLibraryComponents/CheckBox";

import DeleteModal4LearningJourney from "@/admin/molecules/DeleteModal4LearningJourney";
import { deleteSelectedCourse } from "src/pages/api/course-manager";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import ProcessSuccessfulModal from "../../ProcessSuccessfulModal";
import EditIcon from "../../Icons/EditIcon";
import ViewIcon from "../../Icons/ViewIcon";
import SettingIcon from "../../Icons/SettingsIcon";
import CourseMobileOptionModal from "../CourseMobileOptionModal";
import styles from "./CourseTableRow.module.css";
import ToolTip from "../../ToolTip";

type CourseTableRowProp = {
  indexMain: number;
  title: string;
  group: string;
  dateAdded: string;
  module: number;
  courseId: number;
  token: string;
  updateDelete: (arg: number) => void;
  courseDuration: string;
  checkedState: boolean[];
  setCheckedState: (arg: boolean[]) => void;
};

function CourseTableRow(props: CourseTableRowProp): JSX.Element {
  const {
    indexMain,
    title,
    group,
    dateAdded,
    module,
    courseId,
    token,
    updateDelete,
    courseDuration,
    checkedState,
    setCheckedState,
  } = props;

  const [openMenu, setOpenMenu] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showModileOptionFrame, setShowModileOptionFrame] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [displayLoading] = useState(false);
  const [processSuccessful, setDisplayProcessSuccessful] = useState(false);

  useOnClickOutside(dropdownRef, () => setOpenMenu(false));

  function editCourse() {
    localStorage.setItem("editCourseId", `${courseId}`);

    Router.push(
      {
        pathname: "/admin-portal/course-library/edit-course",
      },
      "/admin-portal/course-library/edit-course"
    );
  }

  function viewCourse() {
    localStorage.clear();
    localStorage.setItem("editCourseId", `${courseId}`);
    localStorage.setItem("courseTitle", `${title}`);
    localStorage.setItem("course-duration", courseDuration);
    Router.push(
      {
        pathname: "/admin-portal/course-library/course/course-modules",
      },
      "/admin-portal/course-library/course/course-modules"
    );
  }

  function courseSettings() {
    localStorage.clear();
    localStorage.setItem("editCourseId", `${courseId}`);
    localStorage.setItem("course-group", group);
    localStorage.setItem("course-duration", courseDuration);
    Router.push(
      {
        pathname: "/admin-portal/course-library/course/course-settings",
      },
      "/admin-portal/course-library/course/course-settings"
    );
  }

  const closeProcessSuccessful = () => {
    setDisplayProcessSuccessful(false);
  };

  const deleteCourseMain = () => {
    setShowDeleteModal(true);
    deleteSelectedCourse(courseId, token).then(() => {
      setShowDeleteModal(false);
      setDisplayProcessSuccessful(true);

      setTimeout(() => {
        setShowDeleteModal(false);
        setDisplayProcessSuccessful(false);
        updateDelete(courseId);
      }, 1300);
    });
  };

  const setCheckedElement = (clickedState: any) => {
    const newArrayValue = checkedState.map((checkedItem, index) => {
      if (index === Number(clickedState[0]) - 1) {
        return clickedState[1];
      }
      return checkedItem;
    });
    setCheckedState(newArrayValue);
  };

  const mobileModalAction = (action: string) => {
    if (action === "delete") {
      setShowDeleteModal(true);
    } else if (action === "edit") {
      editCourse();
    } else if (action === "setting") {
      courseSettings();
    } else if (action === "view") {
      viewCourse();
      if (Number(module) < 1) {
        localStorage.setItem("unpublishedClicked", "true");
      }
    }
  };

  return (
    <div className={styles.frame}>
      {showModileOptionFrame && (
        <CourseMobileOptionModal
          showModal={setShowModileOptionFrame}
          title={title}
          group={group}
          dateAdded={dateAdded}
          module={module}
          actionCallBack={mobileModalAction}
        />
      )}
      {showDeleteModal && (
        <DeleteModal4LearningJourney
          setShowDeleteModal={setShowDeleteModal}
          deleteCallBack={deleteCourseMain}
          action={"DeleteCourse"}
        />
      )}
      {displayLoading && (
        <Backdrop>
          <LoadingSpinner />
        </Backdrop>
      )}

      {processSuccessful && (
        <ProcessSuccessfulModal
          closeModal={closeProcessSuccessful}
          action={"Deleted"}
        />
      )}

      <div
        className={styles.phoneFrame}
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
        onClick={() => {
          setShowModileOptionFrame(true);

          // viewCourse();
          // setOpenMenu(false);
        }}
      >
        <div className="w-[75%] h-full flex items-center ">
          <div className="w-[5%] self-center">
            <CheckBox
              id={`${indexMain}`}
              state="default"
              checked={checkedState[indexMain - 1]}
              getCheckedElement={setCheckedElement}
            />
          </div>

          <div className="w-[90%] h-full flex flex-col ml-2">
            <div
              className={`w-full h-1/2 text-[14px] text-[#4856DD] flex ${
                Number(module) < 1 && "justify-between"
              } underline truncate px-2`}
            >
              <div
                className={` ${
                  Number(module) < 1 ? "w-[160px]" : "w-full"
                } truncate`}
              >
                {title}
              </div>

              <div>
                {Number(module) < 1 && (
                  <span className=" pl-[8px] pr-6 relative text-[#FC4409] text-[12px] leading-[150%] bg-[#FFF8F1] py-[2px]">
                    <span>Unpublished</span>

                    <div className="absolute right-0 top-[57%] -translate-y-1/2">
                      <ToolTip
                        content={
                          <div className="w-full flex flex-col justify-center">
                            <p className="font-medium">Unpublished Course</p>
                            <p className="mt-1 text-gray-600 ">
                              This course is currently unpublished because no
                              modules have been added yet. Please check back
                              later for updates!
                            </p>
                          </div>
                        }
                      />
                    </div>
                  </span>
                )}
              </div>
            </div>
            <div
              className={`w-full h-1/2 text-[12px] px-2 flex  items-center overflow-y-hidden`}
            >
              <div>
                <span className="text-[#7B7B7B] ">User Group:</span>
                <span className="text-[#262626] ml-2 ">{group}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[20%] h-full flex flex-col">
          <div className="w-full h-1/2  text-[14px]">
            <Moment format="D/M/yy">{dateAdded}</Moment>
          </div>
          <div className="w-[75px] h-1/2 bg-[#FFEBEE] rounded-[4px] text-[#FF352D] text-[12px] flex justify-center items-center">
            <span>Modules:</span>
            <span>{module}</span>
          </div>
        </div>
      </div>

      <div className="w-full gap-x-2 flex self-center phone:hidden ">
        <div className="w-[5%] self-center">
          <CheckBox
            id={`${indexMain}`}
            state="default"
            checked={checkedState[indexMain - 1]}
            getCheckedElement={setCheckedElement}
          />
        </div>

        <div className="w-[5%] self-center phone:hidden">{`0${indexMain}`}</div>

        <div className="w-[32%] phone:w-5/12 self-center ">
          <div className={`w-[300px] flex justify-between`}>
            <span
              className={`${
                Number(module) < 1 ? "w-[200px]" : "w-full"
              } truncate hover:text-blue500 hover:underline`}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
              onClick={() => {
                viewCourse();
                setOpenMenu(false);
                if (Number(module) < 1) {
                  localStorage.setItem("unpublishedClicked", "true");
                }
              }}
            >
              {title}
            </span>
            {Number(module) < 1 && (
              <span className="pr-6 text-[#FC4409] relative text-[12px] leading-[150%] bg-[#FFF8F1] py-[2px]">
                <span>Unpublished</span>

                <div className="absolute right-0 top-[57%] -translate-y-1/2">
                  <ToolTip
                    content={
                      <div className="w-full flex flex-col justify-center">
                        <p className="font-medium">Unpublished Course</p>
                        <p className="mt-1 text-gray-600 ">
                          This course is currently unpublished because no
                          modules have been added yet. Please check back later
                          for updates!
                        </p>
                      </div>
                    }
                  />
                </div>
              </span>
            )}
          </div>
        </div>
        <div className="w-[20%] self-center phone:hidden truncate">{group}</div>
        <div className="w-[15%] self-center phone:hidden text-center">
          <input type="hidden" value={module} id={`module-type${indexMain}`} />
          {module}
        </div>
        <div className="w-[15%] self-center phone:hidden">
          <Moment format="D/M/yy">
            {dateAdded}
            {/* {eachUser.last_login_date} */}
          </Moment>
        </div>

        <div className="w-[8%] phone:w-2/12 flex justify-center relative">
          <span
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            onClick={() => setOpenMenu(!openMenu)}
            id={`moreOptions4Edit${indexMain}`}
            className=" w-[32px] h-[32px] bg-[#F0F0F0] rounded-[4px] flex justify-center items-center"
          >
            <img
              src="/icons/more.svg"
              alt="more icon"
              className=" w-5 h-5 cursor-pointer rotate-90 "
            />
          </span>

          {openMenu && (
            <div
              //  ref={outerFrame}
              className={styles.menuFrame}
              ref={dropdownRef}
            >
              <div
                className={styles.menuFrameInner}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                onClick={() => {
                  // editCourse(id);
                  editCourse();
                  setOpenMenu(false);
                }}
                id={`editCourseFromCard${indexMain}`}
              >
                <EditIcon />
                <span className="cursor-pointer ml-2">Edit Course</span>
              </div>
              <div className="border border-[#f0f0f0] my-2 " />

              <div
                className={styles.menuFrameInner}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                onClick={() => {
                  viewCourse();
                  setOpenMenu(false);
                  if (Number(module) < 1) {
                    localStorage.setItem("unpublishedClicked", "true");
                  }
                }}
                id={`viewCourseFromCard${indexMain}`}
              >
                <ViewIcon />
                <span className="cursor-pointer ml-2">View Course</span>
              </div>
              <div className="border border-[#f0f0f0] my-2 " />

              <div
                className={styles.menuFrameInner}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                onClick={() => {
                  courseSettings();
                  setOpenMenu(false);
                }}
                //  id={`editCourseFromCard${index}`}
              >
                <SettingIcon />
                <span className="cursor-pointer ml-2">Settings</span>
              </div>
              <div className="border border-[#f0f0f0] my-2 " />

              <div
                className={styles.menuFrameDelete}
                onClick={() => {
                  //    deleteCourse(id);
                  setShowDeleteModal(true);
                  setOpenMenu(false);
                }}
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
                id={`deleteCourseFromCard${indexMain}`}
              >
                <img
                  src="/icons/trash-red.svg "
                  className="w-[16px] h-[16px] mr-2 cursor-pointer"
                  alt="trash"
                />
                <span className="cursor-pointer">Delete Course</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseTableRow;
