import Button from "@/admin/atoms/Button";
import styles from "./GetStartedModal.module.css";

type GetStartedModalProp = {
  setDisplayCreateCourseModal: (arg: boolean) => void;
};

function GetStartedModal(props: GetStartedModalProp): JSX.Element {
  const { setDisplayCreateCourseModal } = props;

  const createNewCourse = () => {
    setDisplayCreateCourseModal(true);
  };

  return (
    <div className={styles.frame}>
      <div className={styles.innerFrame}>
        <div className="w-full flex justify-center flex-col ">
          <div className="w-full text-[#3c3c3c] text-[32px] phone:text-2xl font-bold text-center">
            Get started by creating course
          </div>
          <div className="w-full text-[#818181] text-2xl phone:text-sm font-normal text-center mt-3">
            You can proceed to add task afterwards
          </div>
        </div>
        <div className="mt-8">
          <Button
            variant="primaryPrimaryTwo500"
            onClick={() => {
              createNewCourse();
            }}
          >
            <p className="flex items-center">
              <img
                src="/icons/plusWhite.svg"
                className="w-4 h-4 mr-2"
                alt="plus white"
              />
              Create Course
            </p>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default GetStartedModal;
