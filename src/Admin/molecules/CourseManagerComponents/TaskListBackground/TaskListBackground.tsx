import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import moment from "moment";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Pagination from "@/sharedComponents/molecules/Pagination";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import { deleteSelectedTask } from "src/pages/api/course-manager";
import DeleteModal4LearningJourney from "../../DeleteModal4LearningJourney";
import Backdrop from "../../Backdrop";
import styles from "./TaskListBackground.module.css";

type LearningObjectiveBackgroundProps = {
  isMobile: boolean;
  availableTask: any;
  setAvailableTask: any;
  userDetails: any;
};

function TaskListBackground(
  props: LearningObjectiveBackgroundProps
): JSX.Element {
  const { data: session } = useSession();
  const { isMobile, availableTask, setAvailableTask, userDetails } = props;

  console.log("availableTask", availableTask);

  const [displayDeleteTask, setDisplayDeleteTask] = useState(false);
  const [processSuccessful, setProcessSuccessful] = useState(false);
  const [taskId, setTaskId] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [displayedTask, setDisplayedTask] = useState(availableTask);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(currentPage * itemsPerPage, availableTask.length);

  const currentTasks = availableTask.slice(startIndex, endIndex);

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
      localStorage.setItem("currentAction", "addTask");
      Router.push(
        {
          pathname: "/admin-portal/course-manager/all-courses",
        },
        "/admin-portal/course-manager/all-courses"
      );
    }
  };

  const displayUpdateTaskPage = (taskId2: number) => {
    localStorage.setItem("taskId", `${taskId2}`);
    Router.push(
      {
        pathname: "/admin-portal/course-manager/task-list/task-update",
        query: {
          taskId2,
        },
      },
      "/admin-portal/course-manager/task-list/task-update"
    );
  };

  const deleteTask = () => {
    setDisplayDeleteTask(false);
    setIsLoading(true);

    deleteSelectedTask(
      taskId,
      Number(localStorage.getItem("courseId")),
      userDetails.userToken
    ).then((deleteTaskResonse) => {
      setIsLoading(false);
      if (deleteTaskResonse?.data.message === "task deleted successfully") {
        setAvailableTask(
          availableTask.filter((task: any) => task.id !== taskId)
        );
        setDisplayedTask(
          availableTask.filter((task: any) => task.id !== taskId)
        );
        setProcessSuccessful(true);
        setTimeout(() => {
          setProcessSuccessful(false);
        }, 1300);
      }
    });

    //  savedActionSucessful()
  };

  const savedActionSucessful = () => {
    setTimeout(() => {
      setProcessSuccessful(false);
    }, 1300);
  };

  const [pageReady, setPageReady] = useState(false);
  useEffect(() => {
    setDisplayedTask(availableTask);
    setPageReady(true);
    localStorage.setItem("taskSize", availableTask.length);
  }, []);

  const [selectedTitle, setSelectedTitle] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedModuleQty, setSelectedModuleQty] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedId, setSelectedId] = useState(0);

  const [displayMobileDeleteModal, setDisplayMobileDeleteModal] =
    useState(false);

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

  return (
    <div className={styles.frame}>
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
          className={`${styles.topPane} ${
            currentTasks.length > 0 ? "h-[9%]" : "h-4"
          } `}
        >
          {currentTasks.length > 0 && (
            <div className="w-[40%] phone:w-full  h-[80%] phone:h-11 flex justify-between  ">
              <div className="w-[85%] pl-5 phone:h-full  border  border-[#DEDEDE] outline-[#C2C2C2] rounded-lg relative z-10">
                {searchValue === "" ? (
                  <span>
                    <img
                      src="/icons/searchIconGray.svg"
                      className="absolute top-[30%] left-[4%] z-0"
                      alt="search"
                    />
                  </span>
                ) : null}
                <input
                  type="text"
                  onChange={({ target }) => {
                    setSearchValue(target.value);
                  }}
                  value={searchValue}
                  className={styles.searchInput}
                  placeholder="Search"
                />
              </div>
              <div className="w-12 h-full  bg-[#4856DD] rounded-md flex justify-center items-center cursor-pointer ">
                <img
                  src="/icons/searchButtonWhite.svg"
                  className="w-6 h-6"
                  alt="search"
                />
              </div>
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
        <div className={styles.mainContent}>
          <input
            id="hiddenTaskLength"
            type="hidden"
            value={availableTask.length}
          />
          <div className="phone:w-full h-[88%] phone:h-[78%]">
            {isMobile ? (
              currentTasks.length < 1 ? (
                searchValue !== "" ? (
                  <div className="w-full h-full flex flex-col  justify-center items-center text-2xl">
                    <img
                      src="/icons/task-square.svg"
                      className="w-[180px] h-[180px]"
                      alt="task sqaure"
                    />
                    <div className="text-[#3c3c3c] text-[32px] font-bold mt-8">
                      {" "}
                      Searched Module Not Found
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full  flex justify-center flex-col items-center text-2xl  mt-10">
                    <img
                      src="/icons/task-square.svg"
                      className="w-[180px] h-[180px] phone:w-[94px] phone:h-[94px]"
                      alt="task sqaure"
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
                    {currentTasks.length > 0
                      ? currentTasks.map((task: any) => (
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
                        // onChange={({ target }) => {
                        //   //   activateCheck(target.checked);
                        // }}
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
                  // className={`flex flex-col overflow-y-scroll w-full h-${
                  //     displayedJourney.length < 1 ? "h-0 " : "[45vh]"
                  // }`}
                  className={`flex flex-col overflow-y-scroll w-full h-[49vh]
                        }`}
                >
                  {currentTasks.length > 0
                    ? currentTasks.map((task: any, index: number) => (
                        <tr className="w-[100%] flex items-center py-2 border-b text-[#7B7B7B] ">
                          <td className="w-[7%] text-center ">
                            <input
                              type="checkbox"
                              checked={false}
                              className="w-4 h-4 outline-none accent-crest-purple200"
                              onChange={() => {}}
                            />
                          </td>
                          <td className="w-[11%] ">{`${
                            task.position.length === 1
                              ? "00"
                              : task.position.length === 2
                              ? "0"
                              : ""
                          }${task.position}`}</td>
                          <td className="w-[37%] ">{task.title}</td>
                          <td className="w-[10%] " id={`module-type${index}`}>
                            {task.has_children ? "MT" : "MO"}
                          </td>
                          <td className="w-[11%] ">
                            {task.has_children ? "Yes" : "N/A"}
                          </td>
                          <td className="w-[13%] ">
                            {moment(task.date_added).format("MMM D, YYYY")}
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
                                  displayUpdateTaskPage(task.id);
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
                                  setTaskId(task.id);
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
                      ))
                    : null}
                </tbody>
              </table>
            ) : searchValue !== "" ? (
              <div className="w-full h-full flex flex-col  justify-center items-center text-2xl">
                <img
                  src="/icons/task-square.svg"
                  className="w-[180px] h-[180px]"
                  alt="task sqaure"
                />
                <div className="text-[#3c3c3c] text-[32px] font-bold mt-8">
                  {" "}
                  Searched Module Not Found
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex justify-center flex-col items-center text-2xl mt-10">
                <img
                  src="/icons/task-square.svg"
                  className="w-[180px] h-[180px]"
                  alt="task sqaure"
                />
                <div className="text-[#3c3c3c] text-[32px] font-bold mt-8">
                  No Module Added Yet
                </div>
                <div className="w-full text-center text-[#818181] text-2xl font-normal mt-4">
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

export default TaskListBackground;
