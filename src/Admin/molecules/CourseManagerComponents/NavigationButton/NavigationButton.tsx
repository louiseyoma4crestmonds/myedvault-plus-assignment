import { NavigationButtonProps } from "./NavigationButton.type";
import styles from "./NavigationButton.module.css";

function NavigationButton(props: NavigationButtonProps): JSX.Element {
  const {
    title,
    objectiveType,
    index,
    color,
    setJourneySelected,
    selectedObjectiveCallBack,
    resetFocus,
    availableJourneyTitle,
  } = props;

  return (
    <div
      className={`${styles.frame} ${color ? "bg-[#eee7f8]" : ""}`}
      tabIndex={0}
      onKeyDown={() => {}}
      role="button"
      onClick={() => {
        setJourneySelected(title);
        selectedObjectiveCallBack(title, objectiveType);
        resetFocus(index, availableJourneyTitle);
        localStorage.setItem("focusIndex", `${index}`);
        localStorage.setItem("JourneySelected", `${title}`);
      }}
    >
      <div
        // ref={targetRef}
        className={`${
          color ? "text-[#663AC9] " : "text-[#7b7b7b] "
        } text-sm phone:text-xs font-normal leading-[21px] w-full h-full flex items-center outline-none`}
        // contentEditable={makeEditable}
      >
        {title}
      </div>
      {/* <div className=" w-6 h-6 cursor-pointer ">
        <span
          tabIndex={0}
          onKeyDown={() => {}}
          role="button"
          onClick={() => {
            // setMakeEditable(true)
            //   targetRef.current.focus();
            //  loadPageSelected(title);
          }}
        >
          <img
            src="/images/edit-2.svg"
            alt="arrowDown"
            width={25}
            height={20}
          />
        </span>
      </div> */}
    </div>
  );
}

export default NavigationButton;
