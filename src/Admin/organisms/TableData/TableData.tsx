import { useState, useEffect } from "react";
import { getSessionDetails } from "src/pages/api/user";
import { TableDataProps } from "./TableData.types";

function TableData(Props: TableDataProps): JSX.Element {
  const { tableData, tableColumns, customIndex } = Props;
  const [token, setToken] = useState<string>();

  useEffect(() => {
    if (token === undefined) {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  useEffect(() => {}, []);

  return (
    <div className="bg-white rounded-lg text-sm capitalize">
      <div className="">
        <div className="">
          <div className="visible phone:hidden flex justify-between px-2 border-b">
            {tableData?.map((data: any, index) => (
              <div
                className={`w-${Math.floor(
                  12 / tableColumns.length
                )}/12 self-center py-4  text-black500`}
              >
                {customIndex.map((customData: any) => (
                  <div className="">
                    {customData === index ? (
                      <div
                        className={`w-5/6 flex  gap-x-2 py-1 px-2 rounded-2xl ${
                          data.toLowerCase() === "successful"
                            ? "bg-green50 text-green800"
                            : "bg-[#FFEAEE] text-[#FF2728]"
                        } `}
                      >
                        <div className="self-center">
                          <svg
                            width="8"
                            height="8"
                            viewBox="0 0 8 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="4"
                              cy="4"
                              r="4"
                              fill={
                                data.toLowerCase() === "successful"
                                  ? "#69C380"
                                  : "#F16A6D"
                              }
                            />
                          </svg>
                        </div>
                        <div className="self-center">{data}</div>
                      </div>
                    ) : (
                      <div className="">{data}</div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className=" visible laptop:hidden flex justify-between px-2 place-content-center border-b">
            {tableColumns.map((columnDataToShow) => (
              <div className="self-center">
                {tableData?.map((data: any, index) => (
                  <div className="">
                    {index === columnDataToShow ? (
                      <div
                        className={`w-${
                          5 / tableColumns.length
                        }/5 self-center py-4 text-blue500  laptop:text-black500 `}
                      >
                        {customIndex.map((customData: any) => (
                          <div className="">
                            {customData === index ? (
                              <div
                                className={`flex gap-x-2 py-1 px-2  rounded-2xl ${
                                  data.toLowerCase() === "successful"
                                    ? "bg-green50 text-green800"
                                    : "bg-[#FFEAEE] text-[#FF2728]"
                                } `}
                              >
                                <div className="self-center">
                                  <svg
                                    width="8"
                                    height="8"
                                    viewBox="0 0 8 8"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <circle
                                      cx="4"
                                      cy="4"
                                      r="4"
                                      fill={
                                        data.toLowerCase() === "successful"
                                          ? "#69C380"
                                          : "#F16A6D"
                                      }
                                    />
                                  </svg>
                                </div>
                                <div className="self-center">{data}</div>
                              </div>
                            ) : (
                              <div className="self-center underline ">
                                {data}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TableData;
