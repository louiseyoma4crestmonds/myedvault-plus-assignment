import { useEffect, useState } from "react";
import classnames from "classnames";
import styles from "./NavTabsForMobile.module.css";

type NavMobileProps = {
  setDisplayOverviewPage: (arg: boolean) => void;
  setDisplayObjectivePage: (arg: boolean) => void;
};

function NavTabsForMobile(props: NavMobileProps) {
  // const { setModalValue, setShowModal, title, firstLearningObjectives } = props;
  const { setDisplayOverviewPage, setDisplayObjectivePage } = props;
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedValue, setSelectedValue] = useState({
    value: "overview",
    label: "Overview",
  });
  const options = [
    { value: "overview", label: "Overview" },
    { value: "objective", label: "Objectives" },
    // { value: "extra", label: "Extra quiz" },
  ];

  const handleSelect = () => {
    if (selectedValue) {
      return selectedValue.label;
    }
  };

  // function to handle the dropdown
  const handleDropdown = (e: any) => {
    e.stopPropagation();
    setShowDropdown(!showDropdown);
  };

  const [width, setWidth] = useState<number>(0);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }

  useEffect(() => {
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const isMobile = width <= 768;

  useEffect(() => {
    const handler = () => setShowDropdown(false);

    window.addEventListener("click", handler);
    return () => {
      window.removeEventListener("click", handler);
    };
  });

  const handleSelectedValue = (option: any) => {
    setSelectedValue(option);
  };

  const isSelected = (option: any) => {
    if (!selectedValue) {
      return false;
    }
    return selectedValue.value === option.value;
  };

  /* eslint-disable */

  useEffect(() => {
    if (isMobile) {
      selectedValue?.label === "Overview"
        ? setDisplayOverviewPage(true)
        : setDisplayOverviewPage(false);
      selectedValue?.label === "Objectives"
        ? setDisplayObjectivePage(true)
        : setDisplayObjectivePage(false);
    }
  });

  /* eslint-disable */

  return (
    <div>
      <div className="bg-[#F0F0F0] flex justify-between items-center ">
        <div>
          <span className="text-[#7B7B7B] text-lg ">Showing:</span>{" "}
        </div>

        <div className="w-[50%] relative">
          <div
            className="bg-[#F0F0F0] outline-none border-[#FE6133] border text-[#FE6133] text-sm rounded flex justify-between px-2 items-center min-w-[150px] py-2.5  "
            onClick={handleDropdown}
            onKeyDown={() => {}}
            role="button"
            tabIndex={0}
          >
            {handleSelect()}
            <svg
              className={classnames({
                [styles.secondObjFrameToggle]: true,
                [styles.secondObjFrameToggleOpen]: showDropdown,
              })}
              aria-hidden="true"
              width="18"
              height="9"
              viewBox="0 0 18 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16.8888 0.950012L10.3687 7.47001C9.59875 8.24001 8.33875 8.24001 7.56875 7.47001L1.04875 0.950012"
                stroke="#FF7F58"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>{" "}
          </div>
        </div>
      </div>
      {showDropdown && (
        <div
          className="bg-white w-[150px] absolute right-4 rounded z-10 shadow-md "
          onKeyDown={() => {}}
          role="button"
          tabIndex={0}
        >
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleSelectedValue(option)}
              onKeyDown={() => {}}
              role="button"
              tabIndex={0}
              className={`" border-b-[#F5F5F5] border-b text-[#F5F5F5] text-sm font-normal text-center py-2 rounded cursor-pointer " ${
                isSelected(option) && "bg-[#7B7B7B] "
              }`}
            >
              {" "}
              {option.label}{" "}
            </div>
          ))}
        </div>
      )}

      {/* overviewContent && <LearningJourneyOverviewPage userLearningJourneyMain={""} userRole={""} userObjectives={[]} /> */}
      {/* objectiveContent && (
        <LearningJourneyObjectivePage
          setModalValue={setModalValue}
          setShowModal={setShowModal}
          title={title}
          firstLearningObjectives={firstLearningObjectives}
        />
      ) */}
      {
        //extraQuizContent && <LearningJourneyExtraquizPage />
      }
    </div>
  );
}

export default NavTabsForMobile;
