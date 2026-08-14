"use client";

import { DragEvent, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Button from "@/admin/atoms/Button";
import Pagination from "@/sharedComponents/molecules/Pagination";
import { UserInterface } from "@/admin/Contexts/context";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
// import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import {
  deleteSelectedCourse,
  getAvailableCoursesForCourseLibrary,
  getAvailableCoursesForCourseLibraryNewest,
  getAvailableCoursesForCourseLibraryOldest,
  getTaskByTenant,
  UpdateCoursePositionMain,
} from "src/pages/api/course-manager";
import PlusWhite from "@/admin/atoms/Icons/PlusWhite";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import CheckBox from "@/sharedComponents/atoms/CourseLibraryComponents/CheckBox";
import WhiteTrash from "@/admin/atoms/Icons/WhiteTrash";
import CourseTableRow from "@/admin/atoms/CourseLibraryComponents/CourseTableRow";
import SortAndFilterMain from "@/admin/atoms/CourseLibraryComponents/SortAndFilterMain";
import SearchBoxCourseLibrary from "@/sharedComponents/atoms/CourseLibraryComponents/SearchBoxCourseLibrary";
import Router from "next/router";
// import {useDragControls} from "framer-motion"
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import { getAllUserGroup } from "src/pages/api/user";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import styles from "./AllCoursesBackground.module.css";

type LearningObjectiveBackgroundProps = {
  isMobile: boolean;
  setNavMenuItem: (arg: string[]) => void;
  userDetails: UserInterface;
  setTrialText: (arg: any) => void;
};

function AllCoursesBackground(
  props: LearningObjectiveBackgroundProps
): JSX.Element {
  const { data: session } = useSession();
  const { isMobile, setNavMenuItem, userDetails, setTrialText } = props;

  console.log(setTrialText);

  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);
  const [processSuccessful, setProcessSuccessful] = useState(false);
  const [availableCourses, setAvailableCourses] = useState([{}]);
  const [displayedCourses, setDisplayedCourses] = useState([{}]);
  const [availableTask, setAvailableTask] = useState([{}]);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);
  const [pageReady, setPageReady] = useState(false);
  const [draggingItem, setDraggingItem] = useState(null);
  const [items, setItems] = useState<any>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [displayLoading, setDisplayLoading] = useState(false);
  const [checkedLength, setCheckedLength] = useState(0);

  // console.log("<<<<<<<<<<", userDetails);

  const [searchValue, setSearchValue] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  // const sortValues = ["Newest to Oldest", "Oldest to Newest"];
  const sortValues = ["Oldest to Newest", "Newest to Oldest"];
  const [filterValues, setFilterValues] = useState<string[]>([]);

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [currentIsDrag, setCurrentIsDrag] = useState(false);

  const updateDisplayedCourses = () => {
    getAvailableCoursesForCourseLibrary(
      userDetails.tenant_id,
      userDetails.userToken
    ).then((response) => {
      //    console.log("COURSESSS NNNNNNNN", response);

      if (response?.data.courses.length === 0) {
        Router.push("/admin-portal/course-library/course/no-course-created");
      } else {
        setAvailableCourses(response?.data.courses);
        console.log(">>>>>>>>>>>", response?.data.courses);
        getTaskByTenant(userDetails.tenant_id, userDetails.userToken).then(
          (resT) => {
            setAvailableTask(resT.data.tenant_task);

            const checkedVal2 = response?.data.courses.map(() => false);

            setCheckedState(checkedVal2);

            /* eslint-disable arrow-body-style */
            const newItems = response?.data.courses.map(
              (course: any, index: any) => {
                return {
                  index: index,
                  id: course.id,
                  title: course.title,
                  group: course.group.replaceAll('"', "").replaceAll("?", ","),
                  module: resT.data.tenant_task.filter((task: any) => {
                    return task.course_detail === course.id;
                  }).length,
                  date_added: course.date_added,
                  course_duration: course.course_duration,
                  position: course.position,
                };
              }
            );

            setItems(newItems);

            getAllUserGroup(userDetails.userToken).then((res) => {
              const filterArray = ["All"];
              res.data.groups.forEach((group: any) => {
                filterArray.push(group.title);
              });

              setFilterValues(filterArray);

              setPageReady(true);
            });

            //   setCourseExist(true)
          }
        );
      }
    });
  };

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

  // const DeleteSelectedCourse=(courseIdSelected:number)=>{
  //   deleteSelectedCourse(courseIdSelected, userDetails.userToken)
  //   .then((res)=>{
  //     updateDisplayedCourses()
  //   })
  // }

  const deleteCourses = () => {
    setShowDeleteModal(false);
    setDisplayLoading(true);
    checkedState.forEach((stateVal, index) => {
      if (stateVal === true) {
        //  console.log(items[index])
        deleteSelectedCourse(items[index].id, userDetails.userToken);
        // .then(
        //   () => {
        //     updateDisplayedCourses();
        //   }
        // );
      }
    });
    setDisplayLoading(false);
    setProcessSuccessful(true);
    setTimeout(() => {
      updateDisplayedCourses();
      setProcessSuccessful(false);
      //  window.location.reload()
    }, 1300);
  };

  const batchSelecte = (courseProperties: any) => {
    const checkedVal2 = checkedState.map(() => {
      if (courseProperties[1] === true) {
        return true;
      }

      return false;
    });
    setCheckedState(checkedVal2);
  };

  const loadUserOptionFromArrow = (
    limit: string,
    currentPageFromArrow: number
  ) => {
    setDisplayedCourses(
      availableCourses.slice(Number(limit), currentPageFromArrow)
    );
  };

  useEffect(() => {
    updateDisplayedCourses();
    setNavMenuItem(["Home", "Course Manager", "All Courses", "Course Name"]);
  }, []);

  const searchCourse = (searchedValue: string) => {
    setCurrentIsDrag(false);
    if (searchedValue === "") {
      setItems([]);
      const newItems = availableCourses.map((course: any, index) => {
        return {
          index: index,
          id: course.id,
          title: course.title,
          group: course.group.replaceAll('"', "").replaceAll("?", ","),
          module: availableTask.filter((task: any) => {
            return task.course_detail === course.id;
          }).length,
          date_added: course.date_added,
        };
      });

      setItems(newItems);
    } else {
      setItems([]);
      const newItems = availableCourses
        .filter((course: any) => {
          return course.title
            .toLowerCase()
            .startsWith(searchedValue.toLowerCase());
        })
        .map((course: any) => {
          return {
            // index: index,
            index: course.position - 1,
            id: course.id,
            title: course.title,
            group: course.group.replaceAll('"', "").replaceAll("?", ","),
            module: availableTask.filter((task: any) => {
              return task.course_detail === course.id;
            }).length,
            date_added: course.date_added,
          };
        });

      setItems(newItems);
    }
  };

  const closeProcessSuccessful = () => {
    setProcessSuccessful(false);
  };

  const handleDragStart = (
    e: DragEvent<HTMLDivElement>,
    item: any,
    elementId: any
  ) => {
    setCurrentIsDrag(true);
    setDraggingItem(item);
    e.dataTransfer.setData("text/plain", item);
    console.log(elementId);
    //  const element = document.getElementById(elementId);
    // if(element && draggingItem){
    //   element.style.borderBottom = "1px solid #F5F5F5";
    // }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, elementId: any) => {
    e.preventDefault();
    setCurrentIsDrag(true);
    const element = document.getElementById(elementId);
    if (element) {
      element.style.borderBottom = "2px solid blue";
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>, elementId: any) => {
    e.preventDefault();
    setCurrentIsDrag(true);
    const element = document.getElementById(elementId);
    if (element) {
      element.style.borderBottom = "2px solid blue";
    }
  };
  const handleDragExit = (e: DragEvent<HTMLDivElement>, elementId: any) => {
    e.preventDefault();
    setCurrentIsDrag(true);
    const element = document.getElementById(elementId);
    if (element) {
      element.style.borderBottom = "1px solid #F5F5F5";
    }
  };

  const updateCoursePosition = (positionValue: number, courseId: number) => {
    UpdateCoursePositionMain(
      courseId,
      positionValue,
      userDetails.userToken
    ).then(() => {});
  };

  const handleDrop = (
    e: DragEvent<HTMLDivElement>,
    targetItem: any,
    elementId: any
  ) => {
    e.preventDefault();
    setCurrentIsDrag(true);
    if (!draggingItem) return;

    const element = document.getElementById(elementId);
    if (element) {
      element.style.borderBottom = "1px solid #F5F5F5";
      //   element.style.backgroundColor='red';
    }

    // console.log("CHECKING DRAGGING",draggingItem)

    const currentIndex = items.indexOf(draggingItem);
    const targetIndex = items.indexOf(targetItem);

    // setDraggingItem({
    //   ...draggingItem,
    //   draggingItem.position=targetIndex
    // }
    // )

    if (currentIndex !== -1 && targetIndex !== -1) {
      const newItems = [...items];
      newItems.splice(currentIndex, 1);
      newItems.splice(targetIndex, 0, draggingItem);
      const updatedData = newItems.map((itema, index) => {
        return { ...itema, position: index + 1 };
      });

      setItems(updatedData);
      newItems.forEach((itemToUpdate: any, index) => {
        updateCoursePosition(index + 1, itemToUpdate.id);
      });
    }
    setDraggingItem(null);
  };

  const updateDeletedCourse = (courseId: number) => {
    setAvailableCourses(
      availableCourses.filter((course: any) => {
        return course.id !== courseId;
      })
    );

    const newItems = availableCourses
      .filter((course: any) => {
        return course.id !== courseId;
      })
      .map((course: any, index) => {
        return {
          index: index,
          id: course.id,
          title: course.title,
          group: course.group.replaceAll('"', "").replaceAll("?", ","),
          module: availableTask.filter(
            (task: any) => task.course_detail === course.id
          ).length,
          date_added: course.date_added,
        };
      });

    setItems(newItems);

    if (newItems.length === 0) {
      Router.push("/admin-portal/course-library/course/no-course-created");
    }
  };

  useEffect(() => {
    setCheckedLength(checkedState.filter((vals) => vals === true).length);
  }, [checkedState]);

  const filterModule = () => {};

  const filterAction = (filterValue1: string[]) => {
    setCurrentIsDrag(false);
    if (filterValue1.includes("All") || filterValue1.length === 0) {
      const newItems = availableCourses.map((course: any) => {
        return {
          // index: index,
          index: course.position - 1,
          id: course.id,
          title: course.title,
          group: course?.group?.replaceAll('"', "").replaceAll("?", ","),
          module: availableTask.filter((task: any) => {
            return task.course_detail === course.id;
          }).length,
          date_added: course.date_added,
        };
      });
      setItems(newItems);
    } else {
      const newItems = availableCourses
        .filter((item: any) => {
          if (!item.group) return false;

          const groups = item.group
            .split(/[?,]/) // handle both ',' and '?'
            .map((g: any) => g.trim());

          return groups.some((g: any) => filterValue1.includes(g));
        })
        .map((course: any) => {
          // console.log("KKKKKKKKKK1111111111", course);
          return {
            // index: index,
            index: course.position - 1,
            id: course.id,
            title: course.title,
            group: course.group.replaceAll('"', "").replaceAll("?", ","),
            module: availableTask.filter((task: any) => {
              return task.course_detail === course.id;
            }).length,
            date_added: course.date_added,
          };
        });

      setItems(newItems);
    }
  };

  const sortModule = (sortValue: string) => {
    setCurrentIsDrag(false);
    if (sortValue === "Newest to Oldest") {
      getAvailableCoursesForCourseLibraryOldest(
        userDetails.tenant_id,
        userDetails.userToken
      ).then((response) => {
        setAvailableCourses(response?.data.courses);
        console.log("PPPPPPPP", response?.data.courses);

        setItems([]);
        const newItems = response?.data.courses.map((course: any) => {
          return {
            // index: index,
            index: course.position - 1,
            id: course.id,
            title: course.title,
            group: course.group.replaceAll('"', "").replaceAll("?", ","),
            module: availableTask.filter(
              (task: any) => task.course_detail === course.id
            ).length,
            date_added: course.date_added,
          };
        });

        setItems(newItems);
      });
    } else {
      getAvailableCoursesForCourseLibraryNewest(
        userDetails.tenant_id,
        userDetails.userToken
      ).then((response) => {
        setAvailableCourses(response?.data.courses);

        setItems([]);
        const newItems = response?.data.courses.map((course: any) => {
          return {
            // index: index,
            index: course.position - 1,
            id: course.id,
            title: course.title,
            group: course.group.replaceAll('"', "").replaceAll("?", ","),
            module: availableTask.filter(
              (task: any) => task.course_detail === course.id
            ).length,
            date_added: course.date_added,
          };
        });

        setItems(newItems);
      });
    }
  };

  const setSearchCourse = (typeVal: string) => {
    setCurrentIsDrag(false);
    searchCourse(typeVal);
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
        {showDeleteModal && (
          <DeleteModal4LearningJourney
            setShowDeleteModal={setShowDeleteModal}
            deleteCallBack={deleteCourses}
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

        {displayUpgradeModal && (
          <TrialAccountUpgradeModal
            closeButton={setDisplayUpgradeModal}
            isMobile={isMobile}
          />
        )}

        <div className={styles.mainPane}>
          <input
            type="hidden"
            value={availableCourses.length}
            id="checking-course-length"
          />
          {/* {!noCourseYet ? ( */}
          <div className={styles.topPane}>
            <div className="w-[40%] phone:w-full  h-[80%] phone:h-12 ">
              <SearchBoxCourseLibrary
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                placeHolder={"Search for a course"}
                callBack={setSearchCourse}
              />

              {/* <div className="w-[85%] pl-5 flex items-center text-black800 hover:border-blue800 focus:border-[2px] focus:border-primaryTwo50 border phone:mr-2  border-[#DEDEDE] outline-[#C2C2C2] rounded-lg relative z-10">
                {searchValue === "" ? <SearchIcon /> : null}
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
                <SearchButtonWhite />
              </div> */}
            </div>

            <div className="h-[90%] phone:w-full phone:mb-2 z-5">
              <Button
                id="createCourseButtonListPage"
                variant="primaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  if (
                    availableCourses.length >= 2 &&
                    session?.user.user.token.token.userData.data[0].user
                      .is_trial_account === true
                  ) {
                    setDisplayUpgradeModal(true);
                  } else {
                    Router.push("/admin-portal/course-library/create-course");
                  }
                }}
              >
                <span className="phone:w-full flex items-center phone:justify-center">
                  <PlusWhite />
                  <p>Add New Course</p>
                </span>
              </Button>
            </div>
          </div>
          {/* ) : null} */}

          <div className={styles.courseListContainer}>
            <div className={styles.filterArea}>
              <span className="phone:w-full text-[18px] text-[#262626] font-medium phone:px-4">
                All Courses
              </span>

              <span className="flex gap-x-2 phone:w-full phone:flex phone:justify-between phone:px-4">
                <SortAndFilterMain
                  Target="Filter"
                  SortValues={filterValues}
                  callBack={filterModule}
                  addSearch
                  selectedOptions={selectedOptions}
                  setSelectedOptions={setSelectedOptions}
                  filterAction={filterAction}
                />
                <SortAndFilterMain
                  Target="Sort"
                  SortValues={sortValues}
                  callBack={sortModule}
                  addSearch={false}
                />
              </span>
            </div>
            <div className={styles.courseCardContainer}>
              <input type="hidden" value="1" id="noCourseCreatedModal" />
              <div className={styles.batchDeleteArea}>
                <span className="text-[14px] text-[#555555] ">
                  {checkedLength} of {availableCourses.length} selected
                </span>
                <div className="w-[112px] h-[32px]">
                  <div
                    className={`${
                      checkedLength > 0 ? "" : "opacity-25 pointer-events-none"
                    }`}
                  >
                    {checkedLength > 0 ? (
                      <Button
                        variant="courseBatchDeleteActive"
                        onClick={() => {
                          setShowDeleteModal(true);
                        }}
                      >
                        <span className="flex items-center">
                          <WhiteTrash />
                          <span>Delete</span>
                        </span>
                      </Button>
                    ) : (
                      <Button variant="courseBatchDelete">
                        <span className="flex items-center">
                          <WhiteTrash />
                          <span>Delete</span>
                        </span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <div className={styles.tableFrame}>
                <div className="w-full h-[54px] py-2  px-3 bg-[#f9fafb] border-b rounded-t flex justify-between font-bold text-xs text-black900 ">
                  <input
                    type="hidden"
                    value={items.length}
                    id="courseLengthCheck"
                  />
                  <div className="w-full flex self-center gap-x-2 ">
                    <div className="w-[5%]">
                      <CheckBox
                        id={"checkAllUsersDesktop"}
                        checked={false}
                        getCheckedElement={batchSelecte}
                        state="default"
                      />
                    </div>

                    <div id="table-status" className="w-[5%]  phone:hidden ">
                      S/N
                    </div>

                    <div
                      id="table-name"
                      className="w-[32%] phone:w-[70%] self-center"
                    >
                      COURSE TITLE
                    </div>
                    <div
                      id="table-status"
                      className="w-[20%] self-center phone:hidden  "
                    >
                      GROUPS
                    </div>
                    <div
                      id="table-date-added"
                      className="w-[15%] self-center phone:hidden text-center"
                    >
                      MODULES
                    </div>
                    <div
                      id="table-last-login"
                      className="w-[15%] self-center phone:hidden"
                    >
                      DATE ADDED
                    </div>
                    <div
                      id="table-action"
                      className="w-[8%] phone:w-[20%] flex justify-center"
                    >
                      ACTION
                    </div>
                  </div>
                </div>

                <div className="w-full min-h-[210px]  ">
                  {/* overflow-y-auto */}

                  {items.length > 0 ? (
                    items.map((item: any, index: number) => {
                      return (
                        <div
                          key={item.index}
                          draggable
                          onDragExit={(e) =>
                            handleDragExit(e, `course${index}`)
                          }
                          onDragStart={(e) =>
                            handleDragStart(e, item, `course${index}`)
                          }
                          onDragOver={(e) =>
                            handleDragOver(e, `course${index}`)
                          }
                          onDragEnter={(e) =>
                            handleDragEnter(e, `course${index}`)
                          }
                          onDrop={(e) => handleDrop(e, item, `course${index}`)}
                          onDragLeave={(e) =>
                            handleDragExit(e, `course${index}`)
                          }
                          id={`course${index}`}
                        >
                          {/* {item.title}  */}
                          <CourseTableRow
                            // indexMain={index + 1}
                            indexMain={
                              currentIsDrag ? index + 1 : item.index + 1
                            }
                            title={item.title}
                            group={item.group}
                            dateAdded={item.date_added}
                            module={item.module}
                            courseId={item.id}
                            token={userDetails.userToken}
                            updateDelete={updateDeletedCourse}
                            courseDuration={item.course_duration}
                            checkedState={checkedState}
                            setCheckedState={setCheckedState}
                          />
                        </div>
                      );
                    })
                  ) : (
                    <div className="w-full h-[200px] flex flex-col justify-center items-center  text-[#555555] text-[20px] text-center leading-[150%] ">
                      <img
                        src="/icons/courseLibraryIcons/search-status.svg"
                        className="w-[100px] h-[100px]"
                        alt="search"
                      />
                      <span>No search result for you keyword! </span>
                      <span>
                        Please check to ensure the spelling is correct.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {availableCourses.length > 0 && (
              <div className="w-full flex mt-8 justify-between items-center">
                <span className="text-neutral-800 text-sm font-bold">
                  {`${items.length} Course${items.length > 1 ? "s" : ""}`}
                </span>
                <Pagination
                  currentPage={currentPage}
                  listOfItems={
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
