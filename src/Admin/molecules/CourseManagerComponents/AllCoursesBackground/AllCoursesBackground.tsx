import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import Button from "@/admin/atoms/Button";
import CourseCard from "@/admin/atoms/CourseCard";

import Pagination from "@/sharedComponents/molecules/Pagination";
import NoCourseCreatedYet from "@/admin/atoms/NoCourseCreatedYet";
import { UserInterface } from "@/admin/Contexts/context";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
// import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import {
  getAllAppTask,
  getAvailableCourses,
} from "src/pages/api/course-manager";
import PlusWhite from "@/admin/atoms/Icons/PlusWhite";
import SearchIcon from "src/Candidate/atoms/Icons/SearchIcon";
import SearchButtonWhite from "@/admin/atoms/Icons/SearchButtonWhite";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import CreateCourseTitleModal from "../CreateCourseTitleModal";
import CoursePreferenceModal from "../CoursePreferenceModal";
import CreateCourseMainPage from "../CreateCourseMainPage";
import styles from "./AllCoursesBackground.module.css";

type LearningObjectiveBackgroundProps = {
  isMobile: boolean;
  setNavMenuItem: (arg: string[]) => void;
  userDetails: UserInterface;
  setTrialText: (arg: any) => void;
};

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function AllCoursesBackground(
  props: LearningObjectiveBackgroundProps
): JSX.Element {
  const { data: session } = useSession();
  const { isMobile, setNavMenuItem, userDetails, setTrialText } = props;
  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);

  const [displayPrefferedModel, setDisplayPrefedModal] = useState(false);
  const [showTaskScreen, setShowTaskScreen] = useState(false);
  const [displayCourseList, setDisplayCourseList] = useState(true);
  const [noCourseYet, setNoCourseYet] = useState(false);
  const [taskIsWithModule, setTaskIsWithModule] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [availableCourses, setAvailableCourses] = useState([{}]);
  const [displayedCourses, setDisplayedCourses] = useState([{}]);
  const [availableTask, setAvailableTask] = useState([{}]);
  const [pageReady, setPageReady] = useState(false);

  // console.log("<<<<<<<<<<", userDetails);

  const [searchValue, setSearchValue] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  const loadCourseOption = (limit: string) => {
    if (limit === "all") {
      setDisplayedCourses(availableCourses.slice(0, availableCourses.length));
    } else {
      setDisplayedCourses(
        availableCourses.slice(
          (currentPage - 1) * Number(limit),
          Math.min(currentPage * Number(limit), availableCourses.length)
        )
      );
    }
  };

  const loadUserOptionFromArrow = (
    limit: string,
    currentPageFromArrow: number
  ) => {
    setDisplayedCourses(
      availableCourses.slice(Number(limit), currentPageFromArrow)
    );
  };

  const updateDisplayedCourses = () => {
    getAvailableCourses(userDetails.tenant_id, userDetails.userToken).then(
      (response) => {
        console.log("All Courses", response);
        getAllAppTask(userDetails.userToken).then((taskResponse) => {
          console.log("All Task", taskResponse);
          setAvailableTask(taskResponse?.data.task);
          setAvailableCourses(response?.data.courses);
          setDisplayedCourses(response?.data.courses);
          if (response?.data.courses.length < 1) {
            setNoCourseYet(true);
          } else {
            setNoCourseYet(false);
          }
          setPageReady(true);
        });
      }
    );
  };

  useEffect(() => {
    updateDisplayedCourses();

    if (localStorage.getItem("currentAction") === "addTask") {
      setDisplayPrefedModal(true);
      setNavMenuItem(["Home", "Course Manager", "All Courses", "Course Name"]);
    } else {
      setDisplayPrefedModal(false);
      setNavMenuItem(["Home", "Course Manager", "All Courses"]);
    }
  }, []);

  const preferrenceAction = () => {
    if (
      localStorage.getItem("taskSize") !== undefined &&
      localStorage.getItem("taskSize") !== null &&
      Number(localStorage.getItem("taskSize")) >= 3 &&
      session?.user.user.token.token.userData.data[0].user.is_trial_account ===
        true
    ) {
      setDisplayUpgradeModal(true);
      setDisplayPrefedModal(false);
      setDisplayCourseList(true);
      setShowTaskScreen(false);
    } else {
      setDisplayPrefedModal(false);
      setDisplayCourseList(false);
      setShowTaskScreen(true);
    }
  };

  const returnToCourseList = () => {
    updateDisplayedCourses();
    setDisplayPrefedModal(false);
    setShowTaskScreen(false);
    setDisplayCourseList(true);
  };

  const searchCourse = (searchedValue: string) => {
    setDisplayedCourses(
      availableCourses.filter((courses: any) =>
        courses.title.toLowerCase().includes(searchedValue.toLowerCase())
      )
    );
  };

  const toggleCoursePageNCreateTaskPage = (state: boolean) => {
    localStorage.setItem("create-course", "stage-1");
    if (state) {
      updateDisplayedCourses();
      setShowTaskScreen(false);
      setDisplayCourseList(true);
    } else {
      setDisplayPrefedModal(true);
      setPageIndex(0);
      setShowTaskScreen(true);
      setDisplayCourseList(false);
    }
  };

  const [displayCreateCourseModal, setDisplayCreateCourseModal] =
    useState(false);
  const [processSuccessful, setProcessSuccessful] = useState(false);
  const [saveNaddAnother, setSaveAndAddAnother] = useState(false);

  const closeProcessSuccessful = () => {
    setProcessSuccessful(false);
  };

  useEffect(() => {
    if (showTaskScreen) {
      setTrialText(
        <span>
          You’re on a Starter Plan, you can only create{" "}
          <span className="font-bold">THREE (3)</span> Modules
        </span>
      );
    } else {
      setTrialText(
        <span>
          You’re on a Starter Plan, you can only create{" "}
          <span className="font-bold">TWO (2)</span> Courses
        </span>
      );
    }
  }, [showTaskScreen]);

  if (pageReady) {
    return (
      <div className={styles.frame}>
        {displayUpgradeModal && (
          <TrialAccountUpgradeModal
            closeButton={setDisplayUpgradeModal}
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
              userDetail={userDetails}
              availableCourse={availableCourses}
              mode={"New"}
              page="all-courses"
              setDisplayUpgradeModal={setDisplayUpgradeModal}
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

        {displayPrefferedModel && (
          <CoursePreferenceModal
            closeModal={setDisplayPrefedModal}
            setNavMenuItem={setNavMenuItem}
            preferrenceAction={preferrenceAction}
            setTaskIsWithModule={setTaskIsWithModule}
            isMobile={isMobile}
          />
        )}

        <div className={styles.mainPane}>
          <input
            type="hidden"
            value={availableCourses.length}
            id="checking-course-length"
          />
          {displayCourseList && !noCourseYet ? (
            <div className={styles.topPane}>
              <div className="w-[40%] phone:w-full  h-[80%] phone:h-12 flex justify-between  ">
                <div className="w-[85%] pl-5 flex items-center  border phone:mr-2  border-[#DEDEDE] outline-[#C2C2C2] rounded-lg relative z-10">
                  {searchValue === "" ? (
                    <SearchIcon />
                  ) : // <span>
                  //   <img
                  //     src="/icons/searchIconGray.svg"
                  //     className="absolute top-[30%] left-[4%] z-0"
                  //     alt=""
                  //   />
                  // </span>
                  null}
                  <input
                    type="text"
                    onChange={({ target }) => {
                      setSearchValue(target.value);
                      searchCourse(target.value);
                    }}
                    value={searchValue}
                    className={styles.searchInput}
                    placeholder="Search"
                  />
                </div>
                <div className="w-12 h-full  bg-[#4856DD] rounded-md flex justify-center items-center cursor-pointer ">
                  {/* <img
                    src="/icons/searchButtonWhite.svg"
                    className="w-6 h-6"
                    alt=""
                  /> */}
                  <SearchButtonWhite />
                </div>
              </div>

              <div className="h-[90%] phone:w-full phone:mb-2 z-5">
                <Button
                  id="createCourseButtonListPage"
                  variant="primaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  onClick={() => {
                    if (
                      displayedCourses.length >= 2 &&
                      session?.user.user.token.token.userData.data[0].user
                        .is_trial_account === true
                    ) {
                      setDisplayUpgradeModal(true);
                    } else {
                      setDisplayCreateCourseModal(true);
                    }
                  }}
                >
                  {/* <img
                    src="/icons/plusWhite.svg"
                    className="w-4 h-4 mr-2"
                    alt=""
                  /> */}
                  <PlusWhite />
                  <p className="phone:w-full">Add New Course</p>
                </Button>
              </div>
            </div>
          ) : null}

          {displayCourseList === true && noCourseYet === true ? (
            <div className={styles.noCourseContainer}>
              <NoCourseCreatedYet
                setDisplayCreateCourseModal={setDisplayCreateCourseModal}
                targetApp="Course-Manager"
              />
            </div>
          ) : null}

          {displayCourseList && !noCourseYet ? (
            <div className={styles.courseListContainer}>
              <div className={styles.courseCardContainer}>
                <input type="hidden" value="1" id="noCourseCreatedModal" />
                {displayedCourses.length > 0 && pageReady ? (
                  displayedCourses.map((courseItems: any, index: number) => (
                    <CourseCard
                      courseTitle={courseItems.title}
                      courseDescription={courseItems.description}
                      dateAdded={courseItems.date_added}
                      id={courseItems.id}
                      setDisplayedCourses={setDisplayedCourses}
                      setAvailableCourses={setAvailableCourses}
                      displayedCourses={displayedCourses}
                      availableTaskSize={
                        availableTask.filter(
                          (task: any) => task.course_detail === courseItems.id
                        ).length
                      }
                      isMobile={isMobile}
                      index={index}
                    />
                  ))
                ) : searchValue !== "" ? (
                  <div className="w-full h-full flex justify-center items-center">
                    No searched course found
                  </div>
                ) : (
                  <div className={styles.noCourseContainer}>
                    <NoCourseCreatedYet
                      setDisplayCreateCourseModal={setDisplayCreateCourseModal}
                      targetApp={"Course-Manager"}
                    />
                  </div>
                )}
              </div>

              {availableCourses.length > 0 && (
                <div className="w-full flex mt-8 justify-between items-center">
                  <span className="text-neutral-800 text-sm font-bold">
                    {`${displayedCourses.length} Course${
                      displayedCourses.length > 1 ? "s" : ""
                    }`}
                  </span>
                  <Pagination
                    currentPage={currentPage}
                    listOfItems={
                      // currentCourse
                      searchValue !== "" ? displayedCourses : availableCourses
                    }
                    itemsPerPage={itemsPerPage}
                    setCurrentPage={setCurrentPage}
                    setItemsPerPage={setItemsPerPage}
                    loadUserOption={loadCourseOption}
                    isMobile={isMobile}
                    loadUserOptionFromArrow={loadUserOptionFromArrow}
                  />
                </div>
              )}
            </div>
          ) : null}
          {showTaskScreen && (
            <div className={styles.addTaskContainer}>
              <CreateCourseMainPage
                isMobile={isMobile}
                returnToCourseList={returnToCourseList}
                taskIsWithModule={taskIsWithModule}
                toggleCoursePageNCreateTaskPage={
                  toggleCoursePageNCreateTaskPage
                }
                pageIndex={pageIndex}
                setPageIndex={setPageIndex}
                userDetails={userDetails}
                availableTask={availableTask}
                updateDisplayedCourses={updateDisplayedCourses}
                setDisplayUpgradeModal={setDisplayUpgradeModal}
                setTrialText={setTrialText}
              />
            </div>
          )}
        </div>
      </div>
    );
  }
  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default AllCoursesBackground;
