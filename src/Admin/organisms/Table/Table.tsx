import { useState, useEffect } from "react";
import { getSessionDetails } from "src/pages/api/user";
import CloseButton from "@/admin/atoms/CloseButton";
import Backdrop from "@/sharedComponents/atoms/Backdrop";
import { TableProps } from "./Table.types";
import TableData from "../TableData";

function Table(Props: TableProps): JSX.Element {
  const {
    tableTitle = "Title of table",
    tableData = [],
    indexForMobile = [0],
    customizedIndex,
    tableHeadings = [
      "Heading one",
      "Heading Two",
      "Heading three",
      "Heading Four",
    ],
  } = Props;
  const [token, setToken] = useState<string>();
  const [completeData, setCompleteData] = useState<any>([]);
  const [showCompleteDataModal, setShowCompleteDataModal] =
    useState<boolean>(false);

  useEffect(() => {
    if (token === undefined) {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  useEffect(() => {}, []);

  return (
    <div className="h-full px-4 bg-white py-6 rounded-lg">
      {showCompleteDataModal ? <Backdrop /> : null}

      <div className="h-[600px] overflow-y-scroll space-y-4">
        <div className="text-black700">{tableTitle}</div>
        <div className="visible phone:hidden">
          <div className="flex justify-between bg-[#F9FAFB] h-auto px-2 py-4 text-black900 text-xs font-bold border-b">
            {tableHeadings.map((tableHead: any) => (
              <div
                className={` w-${Math.floor(
                  12 / tableHeadings.length
                )}/12 self-center uppercase`}
              >
                {tableHead}
              </div>
            ))}
          </div>

          {tableData.map((data: any) => (
            <TableData
              tableData={data}
              tableColumns={indexForMobile}
              customIndex={customizedIndex}
            />
          ))}
        </div>

        <div className=" visible laptop:hidden">
          <div className=" flex justify-between bg-[#F9FAFB] px-2 py-4 text-black900 text-xs font-bold border-b">
            {indexForMobile.map((headingsToShow: any) => (
              <div>
                {tableHeadings.map((tableHead: any, index) => (
                  <div>
                    {headingsToShow === index ? (
                      <div
                        className={` w-${
                          5 / indexForMobile.length
                        }/5 self-center uppercase`}
                      >
                        {tableHead}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="">
            {tableData.map((data: any) => (
              <div
                onClick={() => {
                  setCompleteData(data);
                  setShowCompleteDataModal(true);
                }}
                tabIndex={0}
                role="button"
                onKeyDown={() => {
                  setCompleteData(data);
                  setShowCompleteDataModal(true);
                }}
              >
                <div className="">
                  <TableData
                    tableData={data}
                    tableColumns={indexForMobile}
                    customIndex={customizedIndex}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="font-bold text-sm">{tableData.length} Transactions</div>
      </div>
      {showCompleteDataModal ? (
        <div className="w-full phone:w-11/12 absolute top-[40px] left-[15px] ">
          <div className="inset-50 z-50 space-y-6 w-full laptop:w-3/5 bg-white border rounded-lg h-auto  overflow-y-scroll no-scrollbar  p-4 absolute top-[100px] laptop:top-[50px] laptop:bottom-[150px] laptop:left-[300px] laptop:right-[50px] ">
            <div className="flex font-bold justify-between border-b  py-2">
              <div className="">{completeData[1]}</div>
              <div>
                <CloseButton
                  onclick={() => {
                    setShowCompleteDataModal(false);
                  }}
                />
              </div>
            </div>
            <div className="w-full flex place-content-center ">
              <div className="w-3/4 phone:w-full space-y-8 self-center">
                <div className="flex gap-x-2">
                  <div className="text-black500">Date and Time:</div>
                  <div>{completeData[0]}</div>
                </div>
                <div className="flex gap-x-2">
                  <div className="text-black500">Coupon Aplied:</div>
                  <div className="capitalize">{completeData[2]}</div>
                </div>
                <div className="flex gap-x-2">
                  <div className="text-black500">Type:</div>
                  <div>{completeData[3]}</div>
                </div>
                <div className="flex gap-x-2">
                  <div className="text-black500">Amount:</div>
                  <div>£{completeData[4]}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default Table;
