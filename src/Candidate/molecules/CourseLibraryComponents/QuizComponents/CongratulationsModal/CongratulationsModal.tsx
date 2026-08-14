import Backdrop from "src/Candidate/molecules/Backdrop";
import Congratulations from "../Congratulations/Congratulations";

function CongratulationsModal(): JSX.Element {
  return (
    <Backdrop>
      <Congratulations
        variant="modal"
        isMobile={false}
        courseTitle={""}
        modules={0}
        averageScore={0}
      />
    </Backdrop>
  );
}
export default CongratulationsModal;
