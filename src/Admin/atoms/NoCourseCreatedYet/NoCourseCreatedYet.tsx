// import Router from "next/router";
import router from "next/router";
import Button from "../Button";

type Variant = "Course-Manager" | "Course-Library";

type NoCourseCreatedProp = {
  setDisplayCreateCourseModal: (arg: boolean) => void;
  targetApp: Variant;
};

function NoCourseCreatedYet(props: NoCourseCreatedProp): JSX.Element {
  const { setDisplayCreateCourseModal, targetApp } = props;
  return (
    <div className="w-full h-[100%] bg-white p-8 rounded-lg  flex justify-center items-center flex-col">
      <input type="hidden" value="0" id="courseLengthCheck" />
      {targetApp === "Course-Manager" && (
        <img
          src="/icons/course-book.svg"
          alt="book"
          className="w-48 h-48 phone:w-24 phone:h-24"
        />
      )}
      <div className="text-[#3c3c3c] phone:text-center text-[32px] phone:text-[24px] font-bold font-['GT Walsheim Pro'] leading-[48px]">
        {targetApp === "Course-Manager"
          ? "No Course Created Yet"
          : "Get started by creating course"}
      </div>
      <div className="w-full mt-3 text-center text-[#818181] text-2xl phone:text-[16px] font-normal font-['GT Walsheim Pro'] leading-9">
        {targetApp === "Course-Library"
          ? "You can proceed to add task afterwards"
          : "Please click on the button below to create course"}
      </div>

      <div className=" mt-6 phone:w-full phone:text-center phone:mb-2">
        <Button
          variant="primaryPrimaryTwo500"
          width={"normal"}
          onClick={() => {
            if (targetApp === "Course-Manager") {
              setDisplayCreateCourseModal(true);
            } else {
              router.push("/admin-portal/course-library/create-course");
            }
          }}
          id="add-new-courseMain"
        >
          <img src="/icons/plusWhite.svg" className="w-4 h-4" alt="plus" />
          <p className="phone:w-full px-2">
            {targetApp === "Course-Manager"
              ? "Add New Course"
              : "Create Course"}
          </p>
        </Button>
      </div>
    </div>
  );
}

export default NoCourseCreatedYet;
