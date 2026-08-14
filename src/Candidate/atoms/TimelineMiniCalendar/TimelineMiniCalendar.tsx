import Image from "next/image";
import { useState } from "react";
import classnames from "classnames";
import { TimelineMiniCalendarProps } from "./TimelineMiniCalendar.types";
import styles from "./TimelineMiniCalendar.module.css";

import calenderIcon from "../../../public/icons/calenderIcon.svg";

function TimelineMiniCalendar(props: TimelineMiniCalendarProps) {
  const { children } = props;

  const [showDropdown, setShowDropdown] = useState(false);

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <>
      <div
        className={styles.timelineMiniCalendarContainer}
        onClick={handleDropdown}
        onKeyDown={handleDropdown}
        role="button"
        tabIndex={0}
      >
        <button
          id="miniCalendarDropdown"
          type="button"
          data-dropdown-toggle="Dropdown"
          className={styles.timelineMiniCalendarButton}
        >
          <Image src={calenderIcon} width={40} height={40} alt="calendar" />
        </button>

        <svg
          className={classnames({
            [styles.timelineMiniCalendarIcon]: true,
            [styles.timelineMiniCalendarIconOpen]: showDropdown,
          })}
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.82622 6.75L9.16309 11.0869L13.5 6.75"
            stroke="#EF5928"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {showDropdown && <div> {children} </div>}
    </>
  );
}

export default TimelineMiniCalendar;
