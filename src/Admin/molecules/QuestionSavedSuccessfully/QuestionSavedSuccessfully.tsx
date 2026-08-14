import Image from "next/image";

import Backdrop from "../Backdrop";
// import ViewPastQuestionTop from "../ViewPastQuestionTop"

type QuestionSavedSuccessfullyProp = {
  setDisplayQuestionSavedSuccessfully: (arg: boolean) => void;
  saveQuestionAndAddAnotherCall: (arg: boolean) => void;
};

function QuestionSavedSuccessfully(
  props: QuestionSavedSuccessfullyProp
): JSX.Element {
  const { setDisplayQuestionSavedSuccessfully, saveQuestionAndAddAnotherCall } =
    props;

  return (
    <Backdrop>
      <div className="w-full h-full overflow-y-auto flex justify-center">
        <div className="w-[50%] my-8 bg-white rounded-lg">
          <div className="w-full flex justify-end p-2">
            <div
              className=" w-6 h-6 cursor-pointer "
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              onClick={() => {
                setDisplayQuestionSavedSuccessfully(false);
                saveQuestionAndAddAnotherCall(false);
              }}
            >
              <img src="/icons/close-circle.svg" alt="close button" />
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <Image
              src="/images/tick-square.svg"
              width={96}
              height={96}
              alt="tick sqare"
            />
          </div>
          <div className="w-full text-center text-black text-[26px] font-medium font-['GT Walsheim Pro'] leading-loose">
            Question Saved Successfully
          </div>
          <div className="w-full text-center text-[#555555] mt-2 text-base font-normal font-['GT Walsheim Pro'] leading-normal">
            You can add question shortly
          </div>

          {/* <ViewPastQuestionTop
                    question={"What are stages involved in the Software development Lifecycle(SDLC)"}
                    option1={"jhsdc"}
                    option2={"lhvjbnm"}
                    option3={"bjikn"}
                    option4={"oiuo"}
                    index={1}
                /> */}
        </div>
      </div>
    </Backdrop>
  );
}

export default QuestionSavedSuccessfully;
