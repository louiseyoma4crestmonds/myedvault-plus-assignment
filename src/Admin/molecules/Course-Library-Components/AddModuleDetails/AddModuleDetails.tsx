import { useEffect } from "react";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import { useUserDetailContext } from "@/admin/Contexts/context";
// import DurationPicker from "@/admin/atoms/DurationPicker";
import ToolTip from "@/admin/atoms/ToolTip";
import { CreateObjectiveProp } from "./AddModuleDetails.type";

import styles from "./AddModuleDetails.module.css";

function AddModuleDetails(props: CreateObjectiveProp): JSX.Element {
  const {
    mode,
    taskTitle,
    setTaskTitle,
    taskPosition,
    updateDiscardChanges,
    titleIsEmpty,
    titleError,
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
    const inputs = document.querySelectorAll(".durationPicker");

    console.log("HHHHHHHHHHHHh", inputs);
  }, []);

  return (
    <div className={styles.frame}>
      <div className={styles.topPane}>
        <div className="w-full h-11 px-4 py-2.5 bg-neutral-100 rounded-lg justify-start items-start gap-2.5 inline-flex">
          <div className="text-neutral-700 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
            {/* {`Add Module ${taskLength ? Number(taskLength) + 1 : ""} Details`} */}
            {`${mode === "Edit" ? "Edit" : "Add"} Module ${
              mode === "New" ? Number(taskLength) + 1 : taskPosition
            } 
              Details`}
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
            <div className="w-full phone:w-full ">
              <div className="text-[#979797]  text-[16px] font-medium">
                Position
              </div>

              <div className="relative w-full">
                <input
                  type="hidden"
                  value={
                    mode === "Edit"
                      ? taskPosition
                      : taskLength
                      ? taskLength + 1
                      : "1"
                  }
                  id="module-only-position"
                />

                <div className="w-full h-[45px] flex items-center px-2 text-[#979797] border-[1px] border-[#DEDEDE] rounded-[4px]">
                  {mode === "Edit"
                    ? taskPosition
                    : taskLength
                    ? taskLength + 1
                    : "1"}
                </div>

                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <ToolTip
                    content={
                      <div className="w-full flex flex-col justify-center">
                        <p className="font-medium">Course Position</p>
                        <p className="mt-1 text-gray-600 ">
                          This defines the sequence of courses, that follows
                          numerical identifiers such as 1001, 1002, 1003, to
                          indicate their order.
                        </p>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>
            {/* <div className="w-1/2 phone:w-full phone:pl-0 pl-4 phone:mt-4">
              <DurationPicker
                setDuration={setTaskDuration}
                duration={taskDuration}
                name="taskDuration"
                addToolTip
                toolTipTitle="Module Duration"
                toolTipContent="This indicates the time estimated (Content +Quiz) to complete the module by the participants "
              />
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddModuleDetails;
