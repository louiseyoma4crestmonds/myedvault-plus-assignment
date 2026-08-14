import ModuleCard from "src/Candidate/molecules/CourseLibraryComponents/ModuleCard";
import TaskCard from "src/Candidate/molecules/CourseLibraryComponents/TaskCard";
import styles from "./ModuleDetailPage.module.css";

type ModuleDetailPageProps = {
  modules: [];
};

function ModuleDetailPage(props: ModuleDetailPageProps): JSX.Element {
  const { modules } = props;

  const loadAndPlayNewTask = (
    taskId: number,
    isModuleOnly: boolean,
    status: string
  ) => {
    console.log(taskId, isModuleOnly, status);
  };
  return (
    <div className={styles.frame}>
      <div className={styles.moduleArea}>
        {modules.length > 0
          ? modules.map((module: any, index) => {
              if (module.module.has_children) {
                return (
                  <ModuleCard
                    serialNumber={index + 1}
                    module={module.module}
                    activate={false}
                    loadAndPlayNewTask={loadAndPlayNewTask}
                    blinkState={false}
                    setBlinkState={() => {}}
                  />
                );
              }
              return (
                <TaskCard
                  variant="task"
                  status={module.module.progress_status}
                  serialNumber={index + 1}
                  module={module.module}
                  activate={false}
                  loadAndPlayNewTask={loadAndPlayNewTask}
                  blinkState={false}
                  mainModuleId={module.module.module_id}
                  setBlinkState={() => {}}
                  quizDuration={module.module.quiz_duration}
                />
              );
            })
          : null}
      </div>
    </div>
  );
}

export default ModuleDetailPage;
