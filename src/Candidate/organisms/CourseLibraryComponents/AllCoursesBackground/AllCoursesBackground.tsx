import { useEffect, useState } from "react";
import { CourseBackgroundProps } from "@/sharedComponents/TypeDefinition/ObjectTypes";
import CourseEmptyState from "@/admin/atoms/CourseLibraryComponents/CourseEmptyState";
import TitleArea from "src/Candidate/atoms/CourseLibraryComponents/TitleArea";
import CourseTabs from "src/Candidate/molecules/CourseLibraryComponents/CoursesTabs";
import { BtnVariant } from "src/Candidate/molecules/CourseLibraryComponents/CoursesTabs/CourseTabs";
// import PaginationControls from "src/Candidate/atoms/CourseLibraryComponents/PaginationControls";
import Pagination from "@/sharedComponents/molecules/Pagination";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { getUserCoursesByGroup } from "src/pages/api/course-manager";
import CandidateCourseCard from "../../../molecules/CourseLibraryComponents/CandidateCourseCard";

import styles from "./AllCoursesBackground.module.css";

function AllCoursesBackground(props: CourseBackgroundProps): JSX.Element {
  const { UserData, isMobile } = props;

  //  console.log(UserData);

  const [searchValue, setSearchValue] = useState("");
  const [courses, setCourses] = useState([]);
  const [currentCourses, setCurrentCourses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [pageReady, setPageReady] = useState(false);

  const btnListArray = [
    {
      title: "All (28)",
      bntActive: true,
      href: "/candidate/course-library/my-courses/all-courses",
    },
    {
      title: "Not Started (8)",
      bntActive: false,
      href: "/candidate/course-library/my-courses/not-started",
    },
    {
      title: "In Progress (8)",
      bntActive: false,
      href: "/candidate/course-library/my-courses/in-progress",
    },
    {
      title: "Completed (12)",
      bntActive: false,
      href: "/candidate/course-library/my-courses/completed-courses",
    },
  ];

  const [btnList, setBtnList] = useState<BtnVariant[]>(btnListArray);

  const getCourses = () => {
    getUserCoursesByGroup(UserData.token).then((res) => {
      setCourses(
        res.data.data.sort(
          (a: { position: number }, b: { position: number }) =>
            a.position - b.position
        )
      );

      console.log("55555", res);
      setCurrentCourses(
        res.data.data.sort(
          (a: { position: number }, b: { position: number }) =>
            a.position - b.position
        )
      );

      const newArray = [...btnListArray];
      const updatedFirstObject = {
        ...newArray[0],
        title: `All (${res.data.data.length})`,
      };
      const updatedSecondObject = {
        ...newArray[1],
        title: `Not Started (${
          res.data.data.filter(
            (course1: any) => course1.progress_status === "NOT STARTED"
          ).length
        })`,
      };
      const updatedThirdObject = {
        ...newArray[2],
        title: `In Progress (${
          res.data.data.filter(
            (course1: any) => course1.progress_status === "IN PROGRESS"
          ).length
        })`,
      };
      const updatedFourthObject = {
        ...newArray[3],
        title: `Completed (${
          res.data.data.filter(
            (course1: any) => course1.progress_status === "COMPLETED"
          ).length
        })`,
      };

      newArray[0] = updatedFirstObject;
      newArray[1] = updatedSecondObject;
      newArray[2] = updatedThirdObject;
      newArray[3] = updatedFourthObject;

      setBtnList(newArray);

      setPageReady(true);
    });
  };

  useEffect(() => {
    getCourses();
  }, []);

  useEffect(() => {
    setCurrentCourses(
      courses.filter((course: any) =>
        course.title.toLowerCase().includes(searchValue.toLowerCase())
      )
    );
  }, [searchValue]);

  const loadCourseOption = (limit: string) => {
    if (limit === "all") {
      // setDisplayedCourses(availableCourses.slice(0, availableCourses.length));
    } else {
      // setDisplayedCourses(
      //   availableCourses.slice(
      //     (currentPage - 1) * Number(limit),
      //     Math.min(currentPage * Number(limit), availableCourses.length)
      //   )
      // );
    }
  };

  const loadUserOptionFromArrow = (
    limit: string,
    currentPageFromArrow: number
  ) => {
    console.log(limit, currentPageFromArrow);
    // setDisplayedCourses(
    //   availableCourses.slice(Number(limit), currentPageFromArrow)
    // );
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
        <TitleArea searchValue={searchValue} setSearchValue={setSearchValue} />
        {/* <SearchBoxCourseLibrary 
          searchValue={searchValue} 
          setSearchValue={setSearchValue} 
        placeHolder={"Search for a course"} 
        /> */}

        <div className={styles.mainFrame}>
          <div className={styles.title2}>My Learning</div>
          <div className={styles.navArea}>
            <CourseTabs btnList={btnList} page="allcourses" />
          </div>
          <input
            type="hidden"
            value={currentCourses.length}
            id="candidateCourseLength"
          />
          <div
            className={`${styles.courseCardArea} ${
              currentCourses.length > 0
                ? "grid grid-cols-4 gap-8 phone:grid-cols-2 phone:gap-4"
                : ""
            } `}
          >
            {
              /* eslint-disable */
              currentCourses.length > 0 ? (
                currentCourses.map((course: any, index) => {
                  if (Number(course.number_of_module) > 0) {
                    return (
                      <CandidateCourseCard
                        courseTitle={course.title}
                        progressStatus={
                          course.progress_status === "IN PROGRESS"
                            ? "inProgress"
                            : course.progress_status === "COMPLETED"
                            ? "completed"
                            : "notStarted"
                        }
                        totalModule={course.number_of_module}
                        totalQuiz={course.number_of_quiz}
                        completedCourses={course.module_completed}
                        totalCourse={course.number_of_module}
                        // totalCourse={courses.length}
                        isMobile={isMobile}
                        duration={course.duration}
                        courseId={course.course_id}
                        userCourseId={course.User_course_id}
                        imageUrl={course.image_url}
                        indexVal={index}
                      />
                    );
                  }
                })
              ) : /* eslint-disable */
              searchValue !== "" ? (
                <CourseEmptyState target="noSearch" />
              ) : (
                <CourseEmptyState target="all" />
              )
            }
          </div>

          {currentCourses.length > 0 && (
            <div className={styles.paginationArea}>
              <span>
                {currentCourses.length} Course{currentCourses.length > 1 && "s"}
              </span>
              <Pagination
                currentPage={currentPage}
                listOfItems={
                  currentCourses
                  // searchValue !== "" ? displayedCourses : availableCourses
                }
                itemsPerPage={itemsPerPage}
                setCurrentPage={setCurrentPage}
                setItemsPerPage={setItemsPerPage}
                loadUserOption={loadCourseOption}
                isMobile={false}
                loadUserOptionFromArrow={loadUserOptionFromArrow}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default AllCoursesBackground;
