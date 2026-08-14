// import CloseButton from "@/atoms/CloseButton";
// import styles from "../Filter.module.css";
import { useEffect, useState } from "react";

import {
  getFilterParameters,
  countFilterVideos,
} from "src/pages/api/videoLibrary";
import CheckBox from "src/Candidate/molecules/CheckBox";
import Button from "src/Candidate/atoms/Button";
import { FilterProps } from "./Filter.types";

function Filter(props: FilterProps): JSX.Element {
  const {
    token,
    active,
    setVisibility,
    filterChoicesList,
    submittedFilterParams,
  } = props;
  const [filterParameters, setFilterParameters] = useState<any>([]);
  const [filterSubParameters, setFilterSubParameters] = useState<any>([]);
  const [filterChoices, setfilterChoices] = useState<any>([]);
  const [filterChoicesLength, setfilterChoicesLength] = useState(0);
  const [filterButtonStyle, setFilterButtonStyle] = useState("");

  useEffect(() => {
    countFilterVideos();
  }, []);

  useEffect(() => {
    //   console.log("Filter choices length: ", filterChoices.length);
    if (filterChoices.length < 1) {
      setFilterButtonStyle(
        "w-full opacity-40 flex place-content-center  mt-8 pointer-events-none"
      );
    } else {
      setFilterButtonStyle("w-full  flex place-content-center  mt-8");
    }
  }, [filterChoicesLength]);

  useEffect(() => {
    getFilterParameters(token).then((response: any) => {
      if (response?.status === 200) {
        //   console.log(response);
        if (response?.status === 200) {
          const filterValues: any = [];
          for (let i = 0; i < response?.data.data.length; i += 1) {
            if (filterValues.includes(response.data.data[i].parent.name)) {
              // pass
              console.log(setfilterChoices); // Plan in deleting this in future
            } else {
              filterValues.push(response.data.data[i].parent.name);
            }
          }
          setFilterParameters(filterValues);
          setFilterSubParameters(response?.data.data);
        }
      }
    });
  }, []);

  return (
    <div
      className={
        active
          ? "w-full flex flex-row-reverse  overflow-auto absolute top-0 right-0 drop-shadow-md z-50"
          : "hidden"
      }
    >
      <div className=" bg-white  h-auto w-5/6 py-8">
        <div className="mt-8 px-4 flex justify-between text-lg font-medium border-b pb-1">
          <div id="Filter" className="self-center">
            Filter
          </div>
          <div
            className="self-center"
            role="button"
            onKeyDown={() => {}}
            tabIndex={0}
            onClick={() => {
              setVisibility(false);
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="16" cy="16" r="16" fill="#888888" fillOpacity="0.1" />
              <path
                d="M15.9266 15.208L20.4544 10.9473L21.7478 12.1644L17.22 16.4251L21.7478 20.6858L20.4544 21.903L15.9266 17.6422L11.3989 21.903L10.1055 20.6858L14.6332 16.4251L10.1055 12.1644L11.3989 10.9473L15.9266 15.208Z"
                fill="#3D3D3D"
              />
            </svg>
          </div>
        </div>
        <div className="shadow-md pb-8 h-[800px] overflow-y-auto ">
          {filterParameters.map((filterValue: any) => (
            <div className="mt-8 px-4 ">
              <div className="space-y-8 ">
                <div className="text-base font-bold">{filterValue}</div>
                {filterSubParameters.map((subFilterValue: any) => (
                  <div>
                    {subFilterValue.parent.name === filterValue ? (
                      <div className="flex gap-x-2 text-white600">
                        <div>
                          <CheckBox
                            state="default"
                            checked={false}
                            getCheckedElement={() => {
                              if (filterChoices.includes(subFilterValue.name)) {
                                filterChoices.pop(subFilterValue.name);
                              } else {
                                filterChoices.push(subFilterValue.name);
                              }
                              setfilterChoicesLength(filterChoices.length);
                              //   console.log(filterChoices);
                            }}
                          />
                        </div>
                        <div className="text-black900">
                          {subFilterValue.name}
                        </div>
                        <div>|</div>
                        <div>{subFilterValue.video_count}</div>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={filterButtonStyle}>
          <div className="w-full px-4 self-center">
            <Button
              variant="primaryPrimaryTwo500"
              width="full"
              onClick={() => {
                filterChoicesList(filterChoices);
                submittedFilterParams(true);
                setVisibility(false);
                setfilterChoices([]);
              }}
            >
              <div className="w-full text-center">Apply Filter</div>
            </Button>
          </div>
        </div>
      </div>
      <div className="w-1/6 h- opacity-25 bg-black" />
    </div>
  );
}
export default Filter;
