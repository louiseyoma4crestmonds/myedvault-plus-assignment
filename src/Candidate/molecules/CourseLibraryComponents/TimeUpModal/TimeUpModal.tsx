import Image from "next/image";
import Backdrop from "@/admin/molecules/Backdrop";
import Button from "src/Candidate/atoms/Button";
import styles from "./TimeUpModal.module.css";

type TimeUpModalProps = {
  // callBack: (result: any[] | NewObjectType) => void;
  // ob: NewObjectType;
  setGameOver: (arg: boolean) => void;
};
// interface NewObjectType {
//   [key: number]: string;
// }

function TimeUpModal(props: TimeUpModalProps): JSX.Element {
  // const { callBack, ob, setGameOver } = props;
  const { setGameOver } = props;

  console.log(setGameOver);
  return (
    <Backdrop>
      <div className={styles.frame}>
        <div className="w-full flex justify-center mt-8">
          <Image
            src="/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/timeUpIcon.svg"
            width={84}
            height={84}
            alt="time up"
          />
        </div>

        <div className="w-full flex justify-center mt-4 flex flex-col mt-6">
          <div className="w-full text-center font-bold text-[28px] leading-[100%] text-[#262626]">
            Time’s Up!
          </div>
          <div className="w-full flex justify-center mt-2">
            <div className="w-[80%] text-[20px] leading-[100%] text-[#7B7B7B] text-center">
              You did not finish all the questions before time ran out. Your
              progress is saved, and graded.
            </div>
          </div>
        </div>

        <div className="w-full h-[48px] flex justify-center gap-x-4 mt-10">
          <Button
            variant="quizPrimaryBlue500"
            onClick={() => {
              //   callBack(ob);

              setGameOver(false);
              window.location.reload();
              // Router.push("/candidate/course-library/my-courses/learners-page");
            }}
          >
            <span className="px-8 text-[16px]">Submit</span>
          </Button>
        </div>
      </div>
    </Backdrop>
  );
}

export default TimeUpModal;
