import { useEffect, useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import CheckBoxFilter from "@/sharedComponents/atoms/CourseLibraryComponents/CheckBoxFilter";
import SearchIconGray from "../../Icons/SearchIconGray";
import FilterIcon from "../../Icons/FilterIcon";
import SortIcon from "../../Icons/SortIcon";
import ArrowDown from "../../Icons/ArrowDown";
import styles from "./SortAndFilterMain.module.css";

type Variant = "Sort" | "Filter";

type SortAndFilterMainProps = {
  Target: Variant;
  SortValues: string[];
  callBack: (arg: string) => void;
  addSearch: boolean;

  selectedOptions?: string[];
  setSelectedOptions?: (arg: any) => void;
  filterAction?: (arg: string[]) => void;
};

function SortAndFilterMain(props: SortAndFilterMainProps): JSX.Element {
  const {
    Target,
    SortValues,
    callBack,
    addSearch,
    selectedOptions,
    setSelectedOptions,
    filterAction,
  } = props;

  const [filteredGroup, setFilteredGroup] = useState(SortValues);
  const [openMenu, setOpenMenu] = useState(false);
  const [textValue, setTextValue] = useState<any>(
    Target === "Filter" ? "Filter By:" : "Sort By:"
  );
  const [colorSet, setColorSet] = useState(["#c2c2c2", "#c2c2c2"]);
  const [checkedRadio, setCheckedRadio] = useState([false, false, false]);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);

  const resetFocus = (index2: number) => {
    setCheckedRadio(
      checkedRadio.map((x, index) => {
        if (index === index2) {
          return true;
        }
        return false;
      })
    );
    setColorSet(
      colorSet.map((x, index) => {
        if (index === index2) {
          return "#4856DD";
        }
        return "#c2c2c2";
      })
    );
  };

  useEffect(() => {
    resetFocus(0);
    const tempArray = SortValues.map(() => false);
    setCheckedState(tempArray);
  }, []);

  const updateItemAtIndex = (itemIndex: number, newValue: boolean) => {
    const updatedArray = checkedState.map((item, index) => {
      if (index === itemIndex) {
        return newValue;
      }
      return item;
    });
    setCheckedState(updatedArray);
  };

  const filterGroup = (searchValue: string) => {
    if (searchValue === "") {
      setFilteredGroup(SortValues);
    } else {
      const searchedArray = SortValues.filter((filterVal: any) => {
        if (searchValue === "") {
          return SortValues;
        }
        if (filterVal.toLowerCase().includes(searchValue.toLowerCase())) {
          return filterVal;
        }
        return null;
      });

      setFilteredGroup(searchedArray);
    }
  };

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setOpenMenu(false);
  });

  return (
    <div className={styles.frame} ref={outerFrame}>
      <div
        className="min-w-[128px] phone:min-w-[180px] h-[34px]  px-[12px] text-[12px] text-[#3C3C3C] border-[1px] px-[13px] py-[8px] border-[#DEDEDE] bg-[#FAFAFA] rounded-[4px] flex items-center justify-between"
        onClick={() => {
          setOpenMenu(!openMenu);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
        id={Target === "Filter" ? "filterBtn" : "sortBtn"}
      >
        {Target === "Filter" && <FilterIcon />}
        {Target === "Sort" && <SortIcon />}
        <div className=" whitespace-nowrap px-2 max-w-[100px] truncate">
          {textValue}
        </div>
        <span
          className={`${
            openMenu && "rotate-180"
          } transition ease-out duration-300`}
        >
          <ArrowDown />
        </span>
      </div>

      {openMenu && (
        <div className={styles.dropDownMenu}>
          {addSearch && (
            <div className=" w-full mb-2 flex justify-between phone:w-[85%] border border-[#9D9D9D] rounded-lg items-center px-2 phone:px-4 phone:h-12">
              <div className="w-[full h-[30px] flex items-center ">
                <input
                  type="text"
                  className=" w-full text-[#606060] text-[14px] border-none outline-none phone:w-11/12"
                  placeholder="Search "
                  onChange={({ target }) => filterGroup(target.value)}
                />
              </div>
              <SearchIconGray />
            </div>
          )}

          {filteredGroup.map((item: any, index) => (
            <div
              className="w-full flex items-center z-10 cursor-pointer text-[#262626] whitespace-nowrap hover:bg-gray-100 px-2 py-1 hover:rounded-[8px]"
              onClick={() => {
                if (Target === "Sort") {
                  resetFocus(index);
                  setTextValue(item);
                  setOpenMenu(false);
                  callBack(item);
                }

                if (Target === "Filter") {
                  const itemIndex = filteredGroup.findIndex(
                    (obj) => obj === item
                  );

                  if (itemIndex === -1) return;

                  if (selectedOptions && setSelectedOptions && filterAction) {
                    const isChecked = !checkedState[itemIndex];

                    updateItemAtIndex(itemIndex, isChecked);

                    let updatedOptions;

                    if (isChecked) {
                      // Add item if not already present
                      if (!selectedOptions.includes(item)) {
                        updatedOptions = [...selectedOptions, item];
                      } else {
                        updatedOptions = selectedOptions;
                      }
                    } else {
                      // Remove item
                      updatedOptions = selectedOptions.filter(
                        (newItem) => newItem !== item
                      );
                    }

                    setSelectedOptions(updatedOptions);
                    filterAction(updatedOptions);
                  }
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
              id={`${Target === "Filter" ? "filter" + index : "sort" + index}`}
            >
              {Target === "Sort" && (
                <div className="w-4 h-4 relative mr-2">
                  <input
                    type="radio"
                    name="task"
                    checked={checkedRadio[index]}
                    className={`w-4 h-4  accent-[#4856DD] border-[${colorSet[index]}]`}
                  />
                </div>
              )}

              {Target === "Filter" && (
                <div className="mr-2 ">
                  <CheckBoxFilter
                    state="default"
                    checked={checkedState[index]}
                    getCheckedElement={() => {}}
                  />
                </div>
              )}

              <span>{item}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SortAndFilterMain;
