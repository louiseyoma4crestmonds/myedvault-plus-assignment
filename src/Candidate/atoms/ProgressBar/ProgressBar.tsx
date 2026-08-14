import "react-circular-progressbar/dist/styles.css";

import { ProgressBarTypeDashboard } from "src/services/dataTypeDefinition.type";

function ProgressBar(props: ProgressBarTypeDashboard): JSX.Element {
  const {
    completedObjective,
    completedObjectiveSpec,
    notStartedObjectiveSpec,
    inProgressObjectiveSpec,
    objectiveLengthSpec,
    notStartedObjective,
    inProgressObjective,
    objectiveLegth,
    userData,
  } = props;

  // to calculate the percentage for first learning objectives
  const percentage1 = (completedObjective / objectiveLegth) * 100;
  const percentage2 = (notStartedObjective / objectiveLegth) * 100;
  const percentage3 = (inProgressObjective / objectiveLegth) * 100;

  // // to calculate the percentage for specific learning objectives
  const percentage11 = (completedObjectiveSpec / objectiveLengthSpec) * 100;
  const percentage12 = (notStartedObjectiveSpec / objectiveLengthSpec) * 100;
  const percentage13 = (inProgressObjectiveSpec / objectiveLengthSpec) * 100;

  const data = {
    labels: ["Completed", "Not started", "In progress"],
    datasets: [
      {
        label: "first learning Journey",
        data: [percentage1, percentage2, percentage3],
        backgroundColor: ["#009B41", "#C2C2C2", "#F23E04"],
        borderWidth: 3,
        borderRadius: 15,
        offset: 3,
      },
    ],
  };

  const dataSpecific = {
    labels: ["Completed", "Not started", "In progress"],
    datasets: [
      {
        label: "second learning Journey",
        data: [percentage11, percentage12, percentage13],
        backgroundColor: ["#009B41", "#C2C2C2", "#F23E04"],
        borderWidth: 3,
        borderRadius: 15,
        offset: 3,
      },
    ],
  };

  console.log(data, dataSpecific);

  return (
    <div className="w-full flex justify-center">
      {userData.data[0].user.learning_progress.learning_journey === "FIRST" ? (
        <div id="doughnut" />
      ) : (
        <div id="doughnutSecond" />
      )}
    </div>
  );
}
export default ProgressBar;
