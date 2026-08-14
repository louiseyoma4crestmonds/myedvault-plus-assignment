function LearningJourneyNotCompleted() {
  return (
    <div className="w-full h-full bg-crest-background ">
      <div className="w-full flex justify-center">
        <img
          src="/icons/learningJourneyNotCompleted.svg"
          alt="not completed"
          className="w-[50%]"
        />
      </div>
      <div className="w-full flex  flex-col">
        <div className="w-full flex justify-center text-crest-black text-xl font-bold phone:text-center phone:px-8 ">
          Looks like you haven’t finished your First Learning Journey yet!{" "}
        </div>
        <div className="w-full flex justify-center mt-4">
          <div className=" text-crest-black text-xl text-center px-[210px] phone:px-8 ">
            You must complete that to ensure you have a solid foundation of
            knowledge and skills to fully benefit from the more advanced topics.
          </div>
        </div>
      </div>
    </div>
  );
}
export default LearningJourneyNotCompleted;
