import { useState, useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
import FilterIcon from "../../Icons/FilterIcon";
import SortIcon from "../../Icons/SortIcon";
import ArrowDown from "../../Icons/ArrowDown";

import styles from "./SortAndFilter.module.css";

type Variant = "Sort" | "Filter";

type SortAndFilterProp = {
  Target: Variant;
  SortValues: string[];
  callBack: (arg: string) => void;
};

function SortAndFilter(props: SortAndFilterProp): JSX.Element {
  const { Target, SortValues, callBack } = props;

  const [isOpen, setIsOpen] = useState(false);
  const [textValue, setTextValue] = useState(
    Target === "Filter" ? "Filter By:" : "Sort By:"
  );

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setIsOpen(false);
  });

  return (
    <div
      className={styles.frame}
      onClick={() => {
        setIsOpen(!isOpen);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={() => {
        setIsOpen(!isOpen);
      }}
    >
      {Target === "Filter" && <FilterIcon />}
      {Target === "Sort" && <SortIcon />}
      <div className={styles.textStyle}>{textValue}</div>
      <span
        className={`${isOpen && "rotate-180"} transition ease-out duration-300`}
      >
        <ArrowDown />
      </span>

      {isOpen && SortValues.length > 0 && (
        <div className={styles.dropdown} ref={outerFrame}>
          {SortValues.map((values) => (
            <div
              className={styles.dropDownOption}
              onClick={() => {
                setTextValue(values);
                setIsOpen(false);
                callBack(values);
              }}
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
            >
              {values}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SortAndFilter;
