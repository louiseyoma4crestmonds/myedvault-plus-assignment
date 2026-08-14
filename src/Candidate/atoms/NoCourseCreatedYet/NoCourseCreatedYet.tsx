function NoCourseCreatedYet(): JSX.Element {
  return (
    <div className="w-full h-full phone:h-[20%] bg-white py-24 rounded-lg  flex   items-center flex-col">
      <input type="hidden" value="0" id="noCourseCreatedModal" />
      <img
        src="/icons/course-book.svg"
        alt="course-book"
        className="w-48 h-48 phone:w-24 phone:h-24"
      />
      <div className="text-[#3c3c3c] text-[32px] phone:text-[20px] font-bold font-['GT Walsheim Pro'] leading-[48px]">
        No Courses Yet
      </div>
      <div className="w-[40%] phone:w-full phone:px-6 mt-3 text-center text-[#818181] phone:text-[12px] text-[24px] font-normal font-['GT Walsheim Pro'] leading-9">
        The courses will display on the tab from the menu on the left once
        added!
      </div>
    </div>
  );
}

export default NoCourseCreatedYet;
