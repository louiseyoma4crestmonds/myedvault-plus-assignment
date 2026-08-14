import Router from "next/router";
import { useOnClickOutside } from "usehooks-ts";
import { useRef, useState } from "react";
import moment from "moment";
import Backdrop from "src/Candidate/molecules/Backdrop";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import { useUserDetailContext } from "@/admin/Contexts/context";
import { deleteSelectedCourse } from "src/pages/api/course-manager";
import DeleteModal4LearningJourney from "../../molecules/DeleteModal4LearningJourney";

import ProcessSuccessfulModal from "../ProcessSuccessfulModal";
import Button from "../Button";

import styles from "./CourseCard.module.css";

type CourseitemProp = {
  courseTitle: string;
  courseDescription: string;
  dateAdded: string;
  //  tenantId:string;
  id: number;
  // userToken:string;

  availableTaskSize: number;
  displayedCourses: any;
  setDisplayedCourses: (arg: any) => void;
  setAvailableCourses: any;
  isMobile: boolean;
  index: number;
};

function CourseCard(props: CourseitemProp): JSX.Element {
  const {
    courseTitle,
    courseDescription,
    dateAdded,
    //   tenantId,
    id,
    //  userToken,
    availableTaskSize,
    displayedCourses,
    setDisplayedCourses,
    setAvailableCourses,
    isMobile,
    index,
  } = props;

  const numOfTask = availableTaskSize;
  const [openMenu, setOpenMenu] = useState(false);
  const [openPhoneMenu, setOpenPhoneMenu] = useState(false);

  const [selectedId, setSelectedId] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [displayLoading, setDisplayLoading] = useState(false);
  const [processSuccessful, setProcessSuccessful] = useState(false);

  const appUserDetail = useUserDetailContext();

  const editCourse = (id2: number) => {
    localStorage.setItem("currentAction", "editCourse");
    localStorage.setItem("courseId", `${id2}`);
    Router.push(
      {
        pathname: "/admin-portal/course-manager/creat-course",
        query: {
          courseId: id2,
        },
      },
      "/admin-portal/course-manager/create-course"
    );
  };

  const closeProcessSuccessful = () => [setProcessSuccessful(false)];

  const deleteCourse = (id2: number) => {
    setSelectedId(id2);
    setShowDeleteModal(true);
  };

  const deleteCourseMain = () => {
    setShowDeleteModal(false);
    setDisplayLoading(true);
    deleteSelectedCourse(
      selectedId,
      // userToken
      appUserDetail.userToken
    ).then((deleteResponse) => {
      //   console.log("delete......", deleteResponse)
      setDisplayLoading(false);
      if (deleteResponse.data.message === "course deleted successfully") {
        setProcessSuccessful(true);
        setTimeout(() => {
          setProcessSuccessful(false);

          setDisplayedCourses(
            displayedCourses.filter((courses: any) => courses.id !== id)
          );
          setAvailableCourses(
            displayedCourses.filter((courses: any) => courses.id !== id)
          );
          // window.location.reload();
        }, 1300);
      }
    });
  };

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setOpenMenu(false);
  });

  return (
    <div className={styles.frame}>
      {displayLoading && (
        <Backdrop>
          <LoadingSpinner />
        </Backdrop>
      )}
      {showDeleteModal && (
        <DeleteModal4LearningJourney
          setShowDeleteModal={setShowDeleteModal}
          deleteCallBack={deleteCourseMain}
          action={"DeleteCourse"}
        />
      )}
      {processSuccessful && (
        <ProcessSuccessfulModal
          closeModal={closeProcessSuccessful}
          action={"Deleted"}
        />
      )}

      <div className={styles.leftPane}>
        <img src="/icons/note-2.svg" alt="note icon" className="w-12 h-12" />
      </div>
      <div className={styles.middlePane}>
        <div className="text-neutral-800 text-xl font-medium ">
          {courseTitle}
        </div>
        <div className="w-full  ">
          <div className="w-full h-10  line-clamp-2  text-[#555555] text-sm font-normal  ">
            {<div dangerouslySetInnerHTML={{ __html: courseDescription }} />}
          </div>
        </div>
        <div className="w-full flex mt-2 flex-row  justify-between ">
          <div className="flex">
            <div className="text-[#979797]  text-base phone:text-xs font-normal">
              Module Added:
            </div>
            <div className="ml-2 phone:ml-0  phone:font-bold phone:text-xs text-[#fc4409] text-base phone:text-xs font-medium ">
              {numOfTask}
            </div>
          </div>
          <div className="flex">
            <div className="text-[#979797] text-base phone:text-xs font-normal ">
              Date Created:
            </div>
            <div className="ml-2 text-[#05aa4b] text-base phone:text-xs phone:font-bold font-medium ">
              {moment(dateAdded).format("MMM D, YYYY")}
            </div>
          </div>
          <div className="flex phone:invisible phone:w-0 phone:h-0 ">
            <div className="h-8 px-6 py-1 rounded justify-center items-center gap-1.5 inline-flex">
              <div
                className="text-center underline text-[#4856DD] text-base font-normal cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                id={`view-detail-link${index}`}
                onClick={() => {
                  localStorage.setItem("courseId", id + "");
                  localStorage.setItem("courseTitle", courseTitle);

                  Router.push(
                    {
                      pathname: "/admin-portal/course-manager/task-list",
                      query: {
                        courseId: id,
                      },
                    },
                    "/admin-portal/course-manager/task-list"
                  );
                }}
              >
                View Details
              </div>
            </div>
          </div>
        </div>

        <div className="invisible w-0 h-0 phone:visible phone:mb-4  phone:w-full phone:h-[37px] phone:mt-4 phone:flex phone:justify-between">
          <div className="w-[80%] h-[37px]  ">
            <Button
              variant="secondaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              onClick={() => {
                localStorage.setItem("courseId", id + "");
                localStorage.setItem("courseTitle", courseTitle);

                Router.push(
                  {
                    pathname: "/admin-portal/course-manager/task-list",
                    query: {
                      courseId: id,
                    },
                  },
                  "/admin-portal/course-manager/task-list"
                );
              }}
            >
              <p className="w-full">View Details</p>
            </Button>
          </div>

          <div
            className="w-[40px] h-[40px] flex justify-center items-center  bg-neutral-100 rounded "
            onClick={() => setOpenPhoneMenu(!openPhoneMenu)}
            onKeyDown={() => {}}
            tabIndex={0}
            role="button"
          >
            <img
              src="/icons/more.svg"
              alt="more option"
              className=" w-5 h-5 cursor-pointer rotate-90 "
            />
          </div>

          {openPhoneMenu && (
            <div
              ref={outerFrame}
              className="phone:visible invisible phone:w-auto phone:h-auto w-0 h-0 origin-top-right right-0 bg-white top-5 absolute py-4 border border-[#f0f0f0] rounded-lg "
            >
              <div
                className="flex phone:visible invisible phone:w-auto phone:h-auto w-0 h-0 items-center px-4 text-[#4856DD] text-sm font-normal flex  justify-start items-start  "
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                onClick={() => {
                  editCourse(id);
                  setOpenPhoneMenu(false);
                }}
              >
                <img
                  src="/icons/edit-2.svg"
                  className=" w-[16px] h-[16px] mr-2  cursor-pointer"
                  alt="edit button"
                />
                <span className="cursor-pointer">Edit Course</span>
              </div>
              <div className="border border-[#f0f0f0] my-2 " />
              <div
                className="flex phone:visible invisible phone:w-auto phone:h-auto w-0 h-0 items-center px-4 text-[#ff2728] text-sm font-normal"
                onClick={() => {
                  deleteCourse(id);
                  setOpenPhoneMenu(false);
                }}
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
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
      <div className={styles.rightPane}>
        <span
          tabIndex={0}
          role="button"
          onKeyDown={() => {}}
          onClick={() => setOpenMenu(!openMenu)}
          id={`moreOptions4Edit${index}`}
        >
          <img
            src="/icons/more.svg"
            alt="more Icon"
            className=" w-5 h-5 cursor-pointer rotate-90 "
          />
        </span>

        {openMenu && (
          <div
            ref={outerFrame}
            className="phone:invisible phone:w-0 phone:h-0 origin-top-right right-7 bg-white top-8 absolute py-4 border border-[#f0f0f0] rounded-lg "
          >
            <div
              className="flex phone:invisible phone:w-0 phone:h-0 items-center px-4 text-[#663ac9] text-sm font-normal flex  justify-start items-start  "
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
              onClick={() => {
                editCourse(id);
                setOpenMenu(false);
              }}
              id={`editCourseFromCard${index}`}
            >
              <img
                src="/icons/edit-2.svg"
                className=" w-[16px] h-[16px] mr-2  cursor-pointer"
                alt="edit icon"
              />
              <span className="cursor-pointer">Edit Course</span>
            </div>
            <div className="border border-[#f0f0f0] my-2 " />
            <div
              className="flex phone:invisible phone:w-0 phone:h-0 items-center px-4 text-[#ff2728] text-sm font-normal"
              onClick={() => {
                deleteCourse(id);
                setOpenMenu(false);
              }}
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              id={`deleteCourseFromCard${index}`}
            >
              <img
                src="/icons/trash-red.svg "
                className="w-[16px] h-[16px] mr-2 cursor-pointer"
                alt="trash2"
              />
              <span className="cursor-pointer">Delete Course</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CourseCard;
