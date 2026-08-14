import { useEffect } from "react";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import { useUserDetailContext } from "@/admin/Contexts/context";
import { CreateObjectiveProp } from "./AddTaskDetails.type";
import styles from "./AddTaskDetails.module.css";

function AddTaskDetails(props: CreateObjectiveProp): JSX.Element {
  const {
    mode,
    taskTitle,
    setTaskTitle,
    taskPosition,
    setTaskPosition,
    taskDuration,
    setTaskDuration,
    updateDiscardChanges,
    titleIsEmpty,
    positionIsEmpty,
    durationIsEmpty,
    titleError,
    positionError,
    taskLength,
  } = props;

  const UserDetails = useUserDetailContext();
  const setCrums = () => {
    if (mode === "New") {
      UserDetails.setBreadCrumb([
        "Home",
        "Course Manager",
        "Create Course",
        "Add Task",
        "Module Details",
      ]);
    } else {
      UserDetails.setBreadCrumb([
        "Home",
        "Course Manager",
        "All Courses",
        localStorage.getItem("courseTitle") || "",
        "Module Details",
      ]);
    }
  };

  useEffect(() => {
    setCrums();
    console.log("KKKKKKKKKK2222222", taskLength);
  }, []);

  return (
    <div className={styles.frame}>
      <div className={styles.topPane}>
        <div className="w-full h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
          <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
            {/* {`Add Module ${taskLength ? Number(taskLength) + 1 : ""} Details`} */}
            {`Add Module ${Number(taskLength) + 1} Details`}
          </div>
        </div>

        <div className="w-[70%] mt-6 phone:w-full">
          <CrestAgileInput
            variant="text"
            height="medium"
            width="full"
            getInputedValue={setTaskTitle}
            value={taskTitle}
            label="Title"
            required
            isEmpty={titleIsEmpty}
            placeholder="Placeholder input"
            actionCallBack={updateDiscardChanges}
            errMsg={titleError}
            id="taskTitleInputField"
          />
          <div className="w-full flex phone:flex-col mt-4">
            <div className="w-1/2 phone:w-full pr-4 phone:pr-0">
              <CrestAgileInput
                variant="number"
                height="medium"
                width="full"
                getInputedValue={setTaskPosition}
                value={taskPosition}
                label="Position"
                required
                isEmpty={positionIsEmpty}
                placeholder="Eg. 1001"
                actionCallBack={updateDiscardChanges}
                errMsg={positionError}
                id="taskPositionInputField"
              />
            </div>
            <div className="w-1/2 phone:w-full phone:pl-0 pl-4 phone:mt-4">
              <CrestAgileInput
                variant="text"
                height="medium"
                width="full"
                getInputedValue={setTaskDuration}
                value={taskDuration}
                label="Duration"
                required
                isEmpty={durationIsEmpty}
                placeholder="Eg. 60mins"
                actionCallBack={updateDiscardChanges}
                id="taskDurationInputField"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTaskDetails;
