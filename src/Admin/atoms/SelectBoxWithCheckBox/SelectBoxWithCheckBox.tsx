import { useEffect, useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Image from "next/image";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import SearchIconGray from "../Icons/SearchIconGray";
import Button from "../Button";
import styles from "./SelectBoxWithCheckBox.module.css";

type SelectBoxWithCheckBoxProps = {
  selectedOptions: string[];
  setSelectedOptions: (arg: any) => void;
  availableOptions: {
    id: number;
    title: string;
    tenant: number;
  }[];
  userGroupIsEmpty: boolean;
  setDisplayGroupModal: (arg: boolean) => void;
};

function SelectBoxWithCheckBox(props: SelectBoxWithCheckBoxProps): JSX.Element {
  const {
    selectedOptions,
    setSelectedOptions,
    availableOptions,
    userGroupIsEmpty,
    setDisplayGroupModal,
  } = props;

  // console.log("AVbbbbbbbb",availableOptions)
  const [filteredGroup, setFilteredGroup] = useState(availableOptions);
  const [openMenu, setOpenMenu] = useState(false);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);
  const [allGroupChecked, setAllGroupChecked] = useState(false);

  const filterGroup = (searchValue: string) => {
    if (searchValue === "") {
      setFilteredGroup(availableOptions);
    } else {
      const searchedArray = availableOptions.filter((filterVal: any) => {
        if (searchValue === "") {
          return availableOptions;
        }
        if (filterVal.title.toLowerCase().includes(searchValue.toLowerCase())) {
          return filterVal;
        }
        return null;
      });

      setFilteredGroup(searchedArray);
    }
  };

  const updateItemAtIndex = (itemTitle: string, newValue: any) => {
    const itemIndex = availableOptions.findIndex(
      (obj) => obj.title === itemTitle
    );
    const updatedArray = checkedState.map((item, i) => {
      if (i === itemIndex) {
        return newValue;
      }
      return item;
    });
    setCheckedState(updatedArray);
  };

  useEffect(() => {
    setFilteredGroup(availableOptions);
    const tempArray = availableOptions.map(() => false);
    setCheckedState(tempArray);
  }, [availableOptions]);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setOpenMenu(false);
  });

  return (
    <div className={styles.frame} ref={outerFrame}>
      <div className="flex text-[16px] font-medium text-[#262626]">
        User Group
        <span className="text-[16px] font-medium text-[#FF352D]">
          * {userGroupIsEmpty && "Select at least one group for this course"}
        </span>
      </div>
      <div
        className="w-full h-[48px] px-[12px]  text-[16px] text-[#262626] border-[1px] border-[#C2C2C2] rounded-[4px] flex items-center justify-between"
        onClick={() => {
          setOpenMenu(!openMenu);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
        id="group-frame-select"
      >
        <div className="w-[90%] h-full flex items-center">
          {selectedOptions.length < 1 && (
            <span className="text-[14px] text-[#979797]">Select here...</span>
          )}
          {selectedOptions.map((value, index) => (
            <span className="mx-[2px] px-2 py-1 border-[px] border-[#F5F5F5] bg-[#F5F5F5] rounded-[4px] flex items-center  gap-x-2">
              {value}
              <span
                onClick={() => {
                  updateItemAtIndex(
                    value,
                    !checkedState[
                      availableOptions.findIndex((obj) => obj.title === value)
                    ]
                  );
                  setSelectedOptions((prevItems: string[]) =>
                    prevItems.filter((item2: string) => item2 !== value)
                  );
                }}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
                className="cursor-pointer mt-0.5"
                id={`group-created-${index}`}
              >
                <Image
                  src="/icons/x-select.svg"
                  width={12}
                  height={12}
                  alt="select"
                />
              </span>
            </span>
          ))}
        </div>
        <span
        // onClick={()=>{
        //     setOpenMenu(!openMenu)
        // }}
        >
          <Image
            src="/icons/arrow-up.svg"
            width={12}
            height={12}
            alt="arrow"
            className={`cursor-pointer transform transition duration-300 ease-in-out  ${
              openMenu ? "rotate-0" : "rotate-180"
            }`}
          />
        </span>
      </div>

      {openMenu && (
        <div className={styles.dropDownMenu}>
          <div className="h-[40px] w-full flex justify-between phone:w-[85%] border border-[#9D9D9D] rounded-lg items-center px-4 phone:px-4 phone:h-12">
            <div className="w-[90%] h-[40px] flex items-center ">
              <input
                type="text"
                className=" w-full text-[#606060] text-[14px] border-none outline-none phone:w-11/12"
                placeholder="Search for a group..."
                onChange={({ target }) => filterGroup(target.value)}
              />
            </div>
            <SearchIconGray />
          </div>

          <div className="w-full">
            <Button
              variant="secondaryBlue500"
              width={"normal"}
              onClick={() => {
                setDisplayGroupModal(true);
              }}
            >
              <span className="flex gap-x-2 items-center justify-center">
                <Image
                  src="/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/plus.svg"
                  width={16}
                  height={16}
                  alt="plus"
                />
                <span>Create New Group</span>
              </span>
            </Button>
          </div>
          {/* 
          <div
            className="w-full  flex gap-x-2 cursor-pointer hover:bg-gray-100 p-2 hover:rounded-[8px]"
            onClick={() => {
              setAllGroupChecked(!allGroupChecked);
              const itemIndex = availableOptions.findIndex(
                (obj) => obj.title === "All Groups"
              );
              console.log("iNdex", itemIndex);
              updateItemAtIndex("All Groups", !checkedState[itemIndex]);
              if (!checkedState[itemIndex] === true) {
                setSelectedOptions(["All Groups"])
                // if (!selectedOptions.includes("All Groups")) {
                //   setSelectedOptions([...selectedOptions, "All Groups"]);
                // }
              } else {
                setSelectedOptions((prevItems: string[]) =>
                  prevItems.filter((item2: string) => item2 !== "All Groups")
                );
              }
            }}
            role="button"
            tabIndex={0}
            onKeyDown={() => {}}
            //  id={`group-list${index}`}
          >
            <CheckBox
              state="default"
              checked={
                checkedState[
                  availableOptions.findIndex(
                    (obj) => obj.title === "All Groups"
                  )
                ]
              }
              getCheckedElement={() => {}}
            />
            <span>All Groups</span>
          </div> */}

          {filteredGroup.map((item, index) => (
            <div
              className="w-full  flex gap-x-2 cursor-pointer hover:bg-gray-100 p-2 hover:rounded-[8px]"
              onClick={() => {
                if (!allGroupChecked) {
                  const itemIndex = availableOptions.findIndex(
                    (obj) => obj.title === item.title
                  );
                  console.log("iNdex", itemIndex);
                  updateItemAtIndex(item.title, !checkedState[itemIndex]);
                  if (!checkedState[itemIndex] === true) {
                    if (item.title === "All Groups") {
                      setSelectedOptions(["All Groups"]);
                    } else if (!selectedOptions.includes(item.title)) {
                      setSelectedOptions([...selectedOptions, item.title]);
                    }
                  } else if (item.title === "All Groups") {
                    setSelectedOptions((prevItems: string[]) =>
                      prevItems.filter(
                        (item2: string) => item2 !== "All Groups"
                      )
                    );
                  } else {
                    setSelectedOptions((prevItems: string[]) =>
                      prevItems.filter((item2: string) => item2 !== item.title)
                    );
                  }
                }

                if (item.title === "All Groups") {
                  setAllGroupChecked(!allGroupChecked);

                  const itemIndex = availableOptions.findIndex(
                    (obj) => obj.title === "All Groups"
                  );
                  console.log("iNdex", itemIndex);
                  updateItemAtIndex("All Groups", !checkedState[itemIndex]);
                  if (!checkedState[itemIndex] === true) {
                    setSelectedOptions(["All Groups"]);
                  } else {
                    setSelectedOptions((prevItems: string[]) =>
                      prevItems.filter(
                        (item2: string) => item2 !== "All Groups"
                      )
                    );
                  }
                }
                // else if(item.title==="All Groups"){
                //    setAllGroupChecked(allGroupChecked);
                //   const itemIndex = availableOptions.findIndex(
                //     (obj) => obj.title === "All Groups"
                //   );
                //   console.log("iNdex", itemIndex);
                //   updateItemAtIndex("All Groups", !checkedState[itemIndex]);
                //   if (!checkedState[itemIndex] === true) {
                //     setSelectedOptions(["All Groups"])
                //   } else {
                //     setSelectedOptions((prevItems: string[]) =>
                //       prevItems.filter((item2: string) => item2 !== "All Groups")
                //     );
                //   }

                // }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
              id={`group-list${index}`}
            >
              {allGroupChecked && item.title !== "All Groups" ? (
                <div className="w-[24px] h-[24px] border-[1px] border-[#C2C2C2] opacity-50" />
              ) : (
                <CheckBox
                  state="default"
                  checked={
                    checkedState[
                      availableOptions.findIndex(
                        (obj) => obj.title === item.title
                      )
                    ]
                  }
                  getCheckedElement={() => {}}
                />
              )}
              <span
                className={`${
                  allGroupChecked &&
                  item.title !== "All Groups" &&
                  "text-[#262626] opacity-50"
                }`}
              >
                {item.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SelectBoxWithCheckBox;
