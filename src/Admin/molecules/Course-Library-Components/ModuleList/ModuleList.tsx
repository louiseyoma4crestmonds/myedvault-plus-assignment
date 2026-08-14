import { DragEvent, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import moment from "moment";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Pagination from "@/sharedComponents/molecules/Pagination";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import WhiteTrash from "@/admin/atoms/Icons/WhiteTrash";
import SortAndFilterMain from "@/admin/atoms/CourseLibraryComponents/SortAndFilterMain";
import SearchBoxCourseLibrary from "@/sharedComponents/atoms/CourseLibraryComponents/SearchBoxCourseLibrary";

import {
  deleteSelectedTask,
  UpdateModulePositionMain,
} from "src/pages/api/course-manager";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import Backdrop from "../../Backdrop";
import styles from "./ModuleList.module.css";

type LearningObjectiveBackgroundProps = {
  isMobile: boolean;
  availableTask: any;
  setAvailableTask: any;
  userDetails: any;
};

function ModuleList(props: LearningObjectiveBackgroundProps): JSX.Element {
  const { data: session } = useSession();
  const { isMobile, availableTask, setAvailableTask, userDetails } = props;

  const [availableTask2, setAvailableTask2] = useState(availableTask);
  const [displayBatchDelete, setDisplayBatchDelete] = useState(false);
  console.log(setAvailableTask2);

  /* eslint-disable arrow-body-style */

  const [displayDeleteTask, setDisplayDeleteTask] = useState(false);
  const [processSuccessful, setProcessSuccessful] = useState(false);
  const [taskId, setTaskId] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [displayedTask, setDisplayedTask] = useState(availableTask);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(currentPage * itemsPerPage, availableTask.length);
  // const currentTasks = availableTask.slice(startIndex, endIndex);
  const currentTasks = availableTask2.slice(startIndex, endIndex);
  const [allChecked, setAllChecked] = useState(false);
  const [checkedLength, setCheckedLength] = useState(0);
  const [items, setItems] = useState<any>([]);
  const [draggingItem, setDraggingItem] = useState(null);

  const [selectedTitle, setSelectedTitle] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedModuleQty, setSelectedModuleQty] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedId, setSelectedId] = useState(0);
  const sortValues = ["All", "Module Only", "Module with Task"];
  const [currentIsDrag, setCurrentIsDrag] = useState(false);

  const [displayMobileDeleteModal, setDisplayMobileDeleteModal] =
    useState(false);
  const [pageReady, setPageReady] = useState(false);

  const loadTaskOption = (limit: string) => {
    if (limit === "all") {
      setDisplayedTask(availableTask.slice(0, availableTask.length));
    } else {
      setDisplayedTask(availableTask.slice(0, limit));
    }
  };

  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);

  const displayAddedNewTaskPage = () => {
    localStorage.setItem("taskSize", availableTask.length);

    if (
      availableTask.length >= 3 &&
      session?.user.user.token.token.userData.data[0].user.is_trial_account ===
        true
    ) {
      setDisplayUpgradeModal(true);
    } else {
      localStorage.removeItem("unpublishedClicked");
      localStorage.removeItem("module-title");
      localStorage.removeItem("module-duration");
      localStorage.setItem("currentAction", "addTask");
      localStorage.setItem("module-position", availableTask.length + 1);
      Router.push(
        "/admin-portal/course-library/create-course/module-preference"
      );
    }
  };

  const displayUpdateTaskPage = (taskId2: number) => {
    localStorage.setItem("editModuleId", `${taskId2}`);

    Router.push(
      "/admin-portal/course-library/course/course-modules/module-update"
    );
  };

  const deleteSelectedTaskMain = () => {
    setDisplayBatchDelete(false);
    setIsLoading(true);
    checkedState.forEach((stateVal, index) => {
      if (stateVal === true) {
        deleteSelectedTask(
          items[index].id,
          Number(localStorage.getItem("courseId")),
          userDetails.userToken
        );
      }

      if (index === checkedState.length - 1) {
        setIsLoading(false);
        setProcessSuccessful(true);
        setTimeout(() => {
          //    setProcessSuccessful(false);
          window.location.reload();
        }, 1300);
      }
    });
  };

  const deleteTask = () => {
    setDisplayDeleteTask(false);
    setIsLoading(true);

    deleteSelectedTask(
      taskId,
      Number(localStorage.getItem("courseId")),
      userDetails.userToken
    ).then((deleteTaskResonse) => {
      console.log(deleteTaskResonse);
      setIsLoading(false);
      // if (deleteTaskResonse?.data.message === "task deleted successfully") {

      // const newItems = availableTask2
      //   .filter((task: any) => task.id !== taskId)
      //   .map((module: any, index: any) => {
      //     return {
      //       index: index,
      //       id: module.id,
      //       title: module.title,
      //       course_detail: module.course_detail,
      //       has_children: module.has_children,
      //       duration: module.duration,
      //       tenant: module.tenant,
      //       date_added: module.date_added,
      //       position: module.position,
      //     };
      //   });

      // setItems(newItems);

      // const checkedVal2 = availableTask2.map(() => {
      //   return false;
      // });
      // setCheckedState(checkedVal2);

      // setAvailableTask(availableTask.filter((task: any) => task.id !== taskId));
      // setDisplayedTask(availableTask.filter((task: any) => task.id !== taskId));

      console.log(setAvailableTask);
      setProcessSuccessful(true);
      setTimeout(() => {
        //  setProcessSuccessful(false);
        window.location.reload();
      }, 1300);
      //  }
    });

    //  savedActionSucessful()
  };

  useEffect(() => {
    setCheckedLength(checkedState.filter((vals) => vals === true).length);
  }, [checkedState]);

  const savedActionSucessful = () => {
    setTimeout(() => {
      setProcessSuccessful(false);
    }, 1300);
  };

  useEffect(() => {
    setDisplayedTask(availableTask);

    localStorage.setItem("taskSize", availableTask.length);
  }, []);

  const setModalParameters = (
    title: string,
    position: string,
    type2: string,
    moduleQty: string,
    date2: string,
    idMain: number
  ) => {
    setSelectedTitle(title);
    setSelectedPosition(position);
    setSelectedType(type2);
    setSelectedModuleQty(moduleQty);
    setSelectedDate(date2);
    setSelectedId(idMain);
    setDisplayMobileDeleteModal(true);
  };

  useEffect(() => {
    // if(courseExist){
    setCurrentIsDrag(false);
    const newItems = availableTask2.map((module: any, index: any) => {
      return {
        index: index,
        id: module.id,
        title: module.title,
        course_detail: module.course_detail,
        has_children: module.has_children,
        duration: module.duration,
        tenant: module.tenant,
        date_added: module.date_added,
        position: module.position,
      };
    });

    setItems(newItems);

    const checkedVal2 = availableTask2.map(() => {
      return false;
    });
    setCheckedState(checkedVal2);

    setPageReady(true);
  }, [availableTask2]);

  const handleDragStart = (
    e: DragEvent<HTMLDivElement>,
    item: any,
    elementId: any
  ) => {
    setCurrentIsDrag(true);
    setDraggingItem(item);
    e.dataTransfer.setData("text/plain", item);
    console.log(elementId);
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

  const updateModulePosition = (positionValue: number, moduleId: number) => {
    UpdateModulePositionMain(
      moduleId,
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

    const currentIndex = items.indexOf(draggingItem);
    const targetIndex = items.indexOf(targetItem);
    if (currentIndex !== -1 && targetIndex !== -1) {
      const newItems = [...items];
      newItems.splice(currentIndex, 1);
      newItems.splice(targetIndex, 0, draggingItem);

      setItems(newItems);

      const updatedData = newItems.map((itema, index) => {
        return { ...itema, position: index + 1 };
      });
      //  setItems(newItems);
      setItems(updatedData);
      newItems.forEach((itemToUpdate: any, index) => {
        updateModulePosition(index + 1, itemToUpdate.id);
      });
    }
    setDraggingItem(null);
  };

  const sortModule = (sortValue: string) => {
    setCurrentIsDrag(false);
    if (sortValue === "All") {
      const newItems = availableTask2.map((module: any, index: any) => {
        return {
          index: index,
          id: module.id,
          title: module.title,
          course_detail: module.course_detail,
          has_children: module.has_children,
          duration: module.duration,
          tenant: module.tenant,
          date_added: module.date_added,
          position: module.position,
        };
      });

      setItems(newItems);
    } else if (sortValue === "Module Only") {
      const newItems = availableTask2
        .filter((task: any) => {
          return task.has_children === false;
        })

        .map((module: any) => {
          return {
            // index: index,
            index: module.position - 1,
            id: module.id,
            title: module.title,
            course_detail: module.course_detail,
            has_children: module.has_children,
            duration: module.duration,
            tenant: module.tenant,
            date_added: module.date_added,
            position: module.position,
          };
        });

      setItems(newItems);
    } else {
      const newItems = availableTask2
        .filter((task: any) => {
          return task.has_children === true;
        })

        .map((module: any) => {
          return {
            // index: index,
            index: module.position - 1,
            id: module.id,
            title: module.title,
            course_detail: module.course_detail,
            has_children: module.has_children,
            duration: module.duration,
            tenant: module.tenant,
            date_added: module.date_added,
            position: module.position,
          };
        });

      setItems(newItems);
    }
  };

  if (pageReady) {
    return (
      <div className={styles.frame}>
        <div className="w-full px-4 pt-4 phone:px-0 ">
          <Button
            variant="secondaryPrimaryTwo500"
            width={"normal"}
            onClick={() => {
              Router.push("/admin-portal/course-library/all-courses");
            }}
          >
            <span className="phone:w-full flex phone:justify-center items center gap-x-2">
              <img src="/icons/arrow-left.svg" alt="arrow" />
              Back to Course List
            </span>
          </Button>
        </div>

        <div className="px-4 phone:px-0 text-[24px] text-[#262626] font-bold mt-4 ">
          {localStorage.getItem("courseTitle")}
        </div>

        {isLoading && (
          <Backdrop>
            <LoadingState />
          </Backdrop>
        )}
        <div className={styles.mainPane}>
          {displayUpgradeModal && (
            <TrialAccountUpgradeModal
              isMobile={isMobile}
              closeButton={setDisplayUpgradeModal}
            />
          )}
          {displayDeleteTask && (
            <DeleteModal4LearningJourney
              setShowDeleteModal={setDisplayDeleteTask}
              deleteCallBack={deleteTask}
              action={"DeleteTask"}
            />
          )}
          {displayBatchDelete && (
            <DeleteModal4LearningJourney
              setShowDeleteModal={setDisplayBatchDelete}
              deleteCallBack={deleteSelectedTaskMain}
              action={"DeleteTask"}
            />
          )}
          {processSuccessful && (
            <ProcessSuccessfulModal
              closeModal={savedActionSucessful}
              action={"Deleted"}
            />
          )}

          {displayMobileDeleteModal && (
            <Backdrop>
              <div className="w-full p-4 bg-white rounded-lg mx-2">
                <div className="w-full pl-4 flex justify-between items-center text-[#262626] text-[17px] font-bold">
                  <span>{selectedTitle}</span>
                  <span
                    onClick={() => {
                      setDisplayMobileDeleteModal(false);
                    }}
                    onKeyDown={() => {}}
                    tabIndex={0}
                    role="button"
                  >
                    <img
                      src="/icons/x.svg"
                      className="w-5 h-5 cursor-pointer"
                      alt="x button"
                    />
                  </span>
                </div>
                <div className="w-full px-4 flex flex-col gap-2 border-b pb-2 mt-6 border-[#E5E7EB]">
                  <div className="w-full h-6 flex ">
                    <span className="text-[#7B7B7B] mr-4">Position:</span>
                    <span>{selectedPosition}</span>
                  </div>
                  <div className="w-full h-6 flex ">
                    <span className="text-[#7B7B7B] mr-4">Type:</span>
                    <span>{selectedType}</span>
                  </div>
                  <div className="w-full h-6 flex ">
                    <span className="text-[#7B7B7B] mr-4">Task:</span>
                    <span>{selectedModuleQty}</span>
                  </div>
                  <div className="w-full h-6 flex ">
                    <span className="text-[#7B7B7B] mr-4">Date:</span>
                    <span>{selectedDate}</span>
                  </div>
                </div>

                <div className="w-full mt-4 px-4 pb-4 flex phone:gap-x-4 justify-between ">
                  <Button
                    variant="secondaryRed500"
                    width={isMobile ? "full" : "normal"}
                    onClick={() => {
                      setTaskId(selectedId);
                      setDisplayMobileDeleteModal(false);
                      setDisplayDeleteTask(true);
                    }}
                  >
                    <p className="py-1 px-4 phone:w-full phone:text-center flex gap-2">
                      <img
                        src="/icons/trash-no-border.svg"
                        width={16}
                        height={16}
                        alt="trash"
                      />
                      <p>Delete</p>
                    </p>
                  </Button>

                  <Button
                    variant="secondaryPrimaryTwo500"
                    width={isMobile ? "full" : "normal"}
                    onClick={() => {
                      displayUpdateTaskPage(selectedId);
                    }}
                  >
                    <p className="py-1 px-4 phone:w-full phone:text-center flex gap-2">
                      <img
                        src="/icons/edit-no-border.svg"
                        width={16}
                        height={16}
                        alt="edit"
                      />
                      <p>Edit</p>
                    </p>
                  </Button>
                </div>
              </div>
            </Backdrop>
          )}

          <div
            className={` ${styles.topPane} ${
              currentTasks.length > 0 ? "h-[9%]" : "h-4"
            } `}
          >
            {currentTasks.length > 0 && (
              <div className="w-[40%] phone:w-full  h-[42px] phone:h-11 flex justify-between  ">
                <SearchBoxCourseLibrary
                  searchValue={searchValue}
                  setSearchValue={setSearchValue}
                  placeHolder={"Search"}
                  // callBack={setSearchCourse}
                />
              </div>
            )}

            {currentTasks.length > 0 && (
              <div className="h-[90%] phone:w-full phone:mb-2">
                <Button
                  variant="primaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  onClick={displayAddedNewTaskPage}
                  id="addNewModule4rmCourse"
                >
                  <p className="phone:w-full flex items-center justify-center">
                    <img
                      src="/icons/plusWhite.svg"
                      className="w-4 h-4 mr-2"
                      alt="plus"
                    />
                    <p>Add New Module</p>
                  </p>
                </Button>
              </div>
            )}
          </div>
          <div
            className={`${styles.mainContent} ${
              currentTasks.length < 1 ? "" : "mt-[17px]"
            }`}
          >
            {currentTasks.length > 0 && (
              <div className={styles.filterArea}>
                <span className="text-[18px] text-[#262626] font-medium">
                  Course Module
                </span>
                <span>
                  <SortAndFilterMain
                    Target="Sort"
                    SortValues={sortValues}
                    callBack={sortModule}
                    addSearch={false}
                  />
                </span>
              </div>
            )}

            {!(Object.keys(availableTask).length === 0) && (
              <div className={styles.batchDeleteArea}>
                <span className="text-[14px] text-[#555555] ">
                  {checkedLength} of 10 selected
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
                          setDisplayBatchDelete(true);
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
            )}

            <input
              id="hiddenTaskLength"
              type="hidden"
              value={availableTask.length}
            />
            <div className="phone:w-full h-[88%] phone:h-auto">
              {isMobile ? (
                availableTask.length < 1 ? (
                  searchValue !== "" ? (
                    <div className="w-full h-full flex flex-col  justify-center items-center text-2xl">
                      <img
                        src="/icons/task-square.svg"
                        className="w-[180px] h-[180px]"
                        alt="task square"
                      />
                      <div className="text-[#3c3c3c] text-[32px] font-bold mt-8">
                        {" "}
                        Searched Module Not Found
                      </div>
                      <div className="h-12 w-full" />
                    </div>
                  ) : (
                    <div className="w-full h-full phone:h-auto  flex justify-center flex-col items-center text-2xl  mt-10 phone:mt-4">
                      <img
                        src="/icons/task-square.svg"
                        className="w-[180px] h-[180px] phone:w-[94px] phone:h-[94px]"
                        alt="task square"
                      />
                      <div className="text-[#3c3c3c] text-[32px] phone:text-[20px] font-bold mt-8">
                        No Module Added Yet
                      </div>
                      <div className="w-full text-center text-[#818181] text-2xl phone:text-[14px] font-normal mt-4">
                        Please click on the button below to add module
                      </div>

                      <div className="h-full phone:w-full phone:mb-2 mt-10">
                        <Button
                          variant="primaryPrimaryTwo500"
                          width={isMobile ? "full" : "normal"}
                          onClick={displayAddedNewTaskPage}
                          id="addNewModule4rmCourse"
                        >
                          <p className="phone:w-full flex items-center justify-center">
                            <img
                              src="/icons/plusWhite.svg"
                              className="w-4 h-4 mr-2"
                              alt="plus white"
                            />
                            <p>Add New Module</p>
                          </p>
                        </Button>
                      </div>

                      {localStorage.getItem("unpublishedClicked") ===
                        "true" && (
                        <div className={styles.unpublishedCourseFrame}>
                          <div className="text-[#FC4409] text-[20px] font-bold leading-[150%]">
                            Unpublished Course
                          </div>
                          <div className="w-[80%] phone:w-[90%] text-center text-[#FE6133] text-[16px] leading-[135%] ">
                            This course is currently unpublished because no
                            modules have been added yet. Please click on the{" "}
                            <span className="text-[#4856DD]">“Add Module”</span>{" "}
                            button above to add one!
                          </div>
                        </div>
                      )}
                    </div>
                  )
                ) : (
                  <table className="w-full  h-auto text-sm ">
                    <thead className="w-full bg-[#F9FAFB]  flex">
                      <tr className="w-[100%] h-12 flex items-center bg-[#F9FAFB] border-b text-[#3C3C3C]  ">
                        <th className="w-[10%]  ">
                          <input
                            type="checkbox"
                            className="w-4 h-4 bg-[#F9FAFB] outline-none accent-crest-purple200"
                            onChange={() => {}}
                          />
                        </th>
                        <th className="w-[90%] text-left">Module</th>
                      </tr>
                    </thead>

                    <tbody
                      className={`flex flex-col overflow-y-scroll w-full h-[41vh]
                        }`}
                    >
                      {items.length > 0
                        ? items.map((task: any) => (
                            <tr className="w-[100%] flex items-center py-2 border-b text-[#7B7B7B] ">
                              <td className="w-[10%] text-center ">
                                <input
                                  type="checkbox"
                                  checked={false}
                                  className="w-4 h-4 outline-none accent-crest-purple200"
                                  onChange={() => {}}
                                />
                              </td>
                              <td className="w-[90%] text-[#663AC9] underline ">
                                <div
                                  className="w-full h-full text-[14px]"
                                  onClick={() => {
                                    setModalParameters(
                                      task.title,
                                      `${
                                        task.position.length === 1
                                          ? "00"
                                          : task.position.length === 2
                                          ? "0"
                                          : ""
                                      }${task.position}`,
                                      task.has_children ? "MT" : "MO",
                                      task.has_children ? "Yes" : "N/A",
                                      moment(task.date_added).format(
                                        "MMM D, YYYY"
                                      ),
                                      task.id
                                    );
                                  }}
                                  onKeyDown={() => {}}
                                  role="button"
                                  tabIndex={0}
                                >
                                  {task.title}
                                </div>
                              </td>
                            </tr>
                          ))
                        : null}
                    </tbody>
                  </table>
                )
              ) : !(Object.keys(availableTask).length === 0) &&
                searchValue === "" &&
                pageReady ? (
                <table
                  className={`w-full  phone:w-0 phone:h-0 phone:invisible  text-sm`}
                >
                  <thead className="w-full bg-[#F9FAFB]  flex">
                    <tr className="w-[100%] h-12 flex items-center bg-[#F9FAFB] border-b text-[#3C3C3C] ">
                      <th className="w-[7%] ">
                        <input
                          type="checkbox"
                          className="w-4 h-4 bg-[#F9FAFB] outline-none accent-crest-purple200"
                          checked={allChecked}
                          onClick={() => {
                            if (!allChecked === true) {
                              setCheckedState(checkedState.map(() => true));
                            } else {
                              setCheckedState(checkedState.map(() => false));
                            }
                            setAllChecked(!allChecked);
                          }}
                        />
                      </th>
                      <th className="w-[11%] text-left">POSITION</th>
                      <th className="w-[35.5%] text-left">MODULE TITLE</th>
                      <th className="w-[10%] text-left">TYPE</th>
                      <th className="w-[11%] text-left">TASK</th>
                      <th className="w-[13%] text-left">DATE ADDED</th>
                      <th className="w-[10%] text-center">ACTION</th>
                    </tr>
                  </thead>
                  <tbody
                    className={`flex flex-col overflow-y-scroll w-full h-[49vh]
                        }`}
                  >
                    {items.map((item: any, index: number) => (
                      <div
                        key={item.index}
                        draggable
                        onDragExit={(e) => handleDragExit(e, `module${index}`)}
                        onDragStart={(e) =>
                          handleDragStart(e, item, `module${index}`)
                        }
                        onDragOver={(e) => handleDragOver(e, `module${index}`)}
                        onDragEnter={(e) =>
                          handleDragEnter(e, `module${index}`)
                        }
                        onDrop={(e) => handleDrop(e, item, `module${index}`)}
                        onDragLeave={(e) => handleDragExit(e, `module${index}`)}
                        id={`module${index}`}
                      >
                        <tr className="w-[100%] flex items-center py-2 border-b text-[#7B7B7B] cursor-pointer active:border-[#808080]  active:cursor-grabbing ">
                          <td className="w-[7%] text-center ">
                            <input
                              type="checkbox"
                              checked={checkedState[index]}
                              className="w-4 h-4 outline-none accent-crest-purple200"
                              onClick={() => {
                                const newVal = !checkedState[index];
                                let valIndex = 0;
                                setCheckedState(
                                  checkedState.map((val) => {
                                    if (index === valIndex) {
                                      valIndex += 1;
                                      return newVal;
                                    }
                                    valIndex += 1;
                                    return val;
                                  })
                                );
                              }}
                            />
                          </td>
                          <td className="w-[11%] ">{`${
                            item.position.length === 1
                              ? "00"
                              : item.position.length === 2
                              ? "0"
                              : ""
                            // }${index + 1}`}</td>indexMain={currentIsDrag?index + 1:item.index + 1}
                            // }${item.index + 1}`}</td>
                          }${currentIsDrag ? index + 1 : item.index + 1}`}</td>
                          <td
                            className="w-[37%] "
                            onClick={() => {
                              displayUpdateTaskPage(item.id);
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={() => {}}
                          >
                            {item.title}
                          </td>
                          <td className="w-[10%] " id={`module-type${index}`}>
                            {item.has_children ? "MT" : "MO"}
                          </td>
                          <td className="w-[11%] ">
                            {item.has_children ? "Yes" : "N/A"}
                          </td>
                          <td className="w-[13%] ">
                            {moment(item.date_added).format("MMM D, YYYY")}
                          </td>
                          <td className="w-[10%]">
                            <div className="w-[100%] flex justify-center">
                              <div
                                className="w-6 h-6 cursor-pointer"
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  // viewObjectiveDetails("Introduction to Product Owner");
                                  displayUpdateTaskPage(item.id);
                                }}
                                id={`editTask-test${index + 1}`}
                              >
                                <img
                                  src="/icons/editQuestionButton.png"
                                  width={32}
                                  height={32}
                                  alt="edit question"
                                />
                              </div>
                              <div
                                className="w-6 h-6 ml-4 cursor-pointer"
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  setTaskId(item.id);
                                  setDisplayDeleteTask(true);
                                }}
                                id={`deleteTask-test${index + 1}`}
                              >
                                <img
                                  src="/icons/deleteQuestionButton.png"
                                  width={32}
                                  height={32}
                                  alt="delete question"
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      </div>
                    ))}
                  </tbody>
                </table>
              ) : searchValue !== "" ? (
                <div className="w-full h-[200px] flex flex-col justify-center items-center  text-[#555555] text-[20px] text-center leading-[150%] ">
                  <img
                    src="/icons/courseLibraryIcons/search-status.svg"
                    className="w-[100px] h-[100px]"
                    alt="search"
                  />
                  <span>No search result for you keyword! </span>
                  <span>Please check to ensure the spelling is correct.</span>
                </div>
              ) : (
                // <div className="w-full h-full flex flex-col justify-center items-center text-2xl">
                //   <img
                //     src="/icons/task-square.svg"
                //     className="w-[140px] h-[140px]"
                //     alt=""
                //   />
                //   <div className="text-[#3c3c3c] text-[32px] font-bold mt-8 ">
                //     {" "}
                //     Searched Module Not Found
                //   </div>
                //   <div className="h-12 w-full" />
                // </div>
                <div className="w-full h-full flex justify-center flex-col items-center text-2xl my-12">
                  <img
                    src="/icons/task-square.svg"
                    className="w-[160px] h-[160px]"
                    alt="task square"
                  />
                  <div className="text-[#3c3c3c] text-[32px] font-bold mt-8">
                    No Module Added Yet
                  </div>
                  <div className="w-full text-center text-[#818181] text-[18px] font-normal mt-4">
                    Please click on the button below to add module
                  </div>

                  <div className="h-full phone:w-full phone:mb-2 mt-10">
                    <Button
                      variant="primaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      onClick={displayAddedNewTaskPage}
                      id="addNewModule4rmCourse"
                    >
                      <p className="phone:w-full flex items-center justify-center">
                        <img
                          src="/icons/plusWhite.svg"
                          className="w-4 h-4 mr-2"
                          alt="plus"
                        />
                        <p>Add New Module</p>
                      </p>
                    </Button>
                  </div>

                  {localStorage.getItem("unpublishedClicked") === "true" && (
                    <div className={styles.unpublishedCourseFrame}>
                      <div className="text-[#FC4409] text-[20px] font-bold leading-[150%]">
                        Unpublished Course
                      </div>
                      <div className="w-[80%] text-center text-[#FE6133] text-[16px] leading-[135%] ">
                        This course is currently unpublished because no modules
                        have been added yet. Please click on the{" "}
                        <span className="text-[#4856DD]">“Add Module”</span>{" "}
                        button above to add one!
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {!(Object.keys(availableTask).length === 0) &&
              searchValue === "" &&
              pageReady && (
                <div className="w-full flex mt-8 justify-between items-center phone:justify-center phone:flex-col">
                  <span className="text-neutral-800 text-sm font-bold">
                    {`${currentTasks.length} Modules`}
                  </span>
                  <Pagination
                    isMobile={isMobile}
                    currentPage={currentPage}
                    listOfItems={
                      searchValue !== "" ? displayedTask : availableTask
                    }
                    itemsPerPage={itemsPerPage}
                    setCurrentPage={setCurrentPage}
                    setItemsPerPage={setItemsPerPage}
                    loadUserOption={loadTaskOption}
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

export default ModuleList;
