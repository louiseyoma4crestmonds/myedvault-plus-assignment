import { useState, useEffect } from "react";
import {
  getPackageFeatures,
  getPackageOffers,
  getPackagePlanDetails,
} from "src/pages/api/pricing";
import { AdminPackageCardProps } from "./AdminPackageCard.types";

function AdminPackageCard(Props: AdminPackageCardProps): JSX.Element {
  const {
    id,
    name,
    summary,
    numberOfUsers,
    cost,
    value = 999,
    period,
    isActivePlan = false,
    showButton = true,
    setPayForPlan,
    variant = "potrait",
  } = Props;
  const [offers, setOffers] = useState([]);
  const [featuresSupported, setFeaturesSupported] = useState([]);
  const [packagePlanDetails, setPackagePlanDetails] = useState([]);
  useEffect(() => {
    getPackageOffers(id).then((response) => {
      setOffers(response.data.data[0]);
    });
    getPackageFeatures(id).then((response) => {
      setFeaturesSupported(response.data.data[0]);
    });
    getPackagePlanDetails(id).then((response: any) => {
      setPackagePlanDetails(response.data.data[0]);
    });
  }, [period]);

  return (
    <div
      id={`package${name.split(" ")[0] + name.split(" ")[1]}`}
      className="pb-8"
    >
      {variant === "landscape" ? (
        <div className="w-full rounded-lg shadow-md border h-[680px]  ">
          <div className="px-6 py-10 flex gap-x-4 justify-between">
            <div className="space-y-6">
              <div className="w-full flex text-[#262626]">
                <img
                  src="/icons/Other-03.svg"
                  className="w-10 h-10"
                  alt="other package"
                />
                <span
                  className={` phone:text-[24px] leading-[120%] text-3xl text-black font-medium ml-4`}
                >
                  {name}
                </span>
              </div>
              <div
                className={` w-full text-[#7B7B7B] leading-[150%] text-black500 text-base phone:text-[16px] mt-4`}
              >
                {summary}
              </div>
              <div className="flex justify-between">
                <div className="w-1/4 py-1 px-3 text-base text-center rounded-xl bg-[#EEE7F8] text-blue500">
                  {numberOfUsers > 998 ? "Unlimited" : numberOfUsers}
                </div>
                <div className="w-1/4 font-bold text-3xl text-blue500">
                  <span className="">
                    £{cost}
                    <span className="text-sm">
                      /
                      {period === "monthly"
                        ? "month"
                        : period === "yearly"
                        ? "year"
                        : ""}
                    </span>
                  </span>
                </div>
              </div>

              <div className="border " />
              <div className="w-full mt-8 flex font-bold flex-col gap-y-4 phone:mb-14 phone:pb-[24px]  text-base">
                {offers.map((offer: any) => (
                  <div>
                    <div className="w-full flex">
                      <img
                        src="/icons/Small.svg"
                        width={22}
                        height={22}
                        alt="small package"
                      />
                      <span className=" ml-2 leading-[150%]">{offer.name}</span>
                    </div>
                    <div>
                      {offer.name.includes("eatures") ? (
                        <div className="ml-6 space-y-2">
                          {featuresSupported.map((feature: any) => (
                            <div className="w-full flex ml-4">
                              <div
                                className={`bg-white self-center rounded-full w-1 h-1`}
                              />
                              <div className="self-center ml-2 font-normal leading-[150%]">
                                {feature.name}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-1/2 rounded-lg ">
              <div className="p-3 border h-full rounded-xl space-y-4  text-sm bg-[#EDEEFC]">
                <div>Plan Details:</div>
                <div className="space-y-3">
                  {packagePlanDetails.map((planDetails: any) => (
                    <div className="font-bold flex gap-x-2">
                      <div className="mt-2">
                        <div className={`bg-black w-1 h-1  rounded-full`} />
                      </div>
                      <div className="">
                        <span>{planDetails.heading}: </span>
                        <span className="font-normal">{planDetails.body}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-auto flex justify-between gap-x-10 gap-y-0 phone:gap-y-10 phone:flex-col ">
          <div className="w-full phone:w-full h-full rounded-3xl relative flex flex-col p-6 phone:pb-0 border ">
            <div className="w-full space-y-6  h-full relative ">
              <div className="w-full flex text-[#262626]">
                <img
                  src="/icons/Other-03.svg"
                  className="w-10 h-10"
                  alt="other package"
                />
                <span
                  className={` phone:text-[24px] leading-[120%] text-[30px] font-medium ml-4`}
                >
                  {name}
                </span>
              </div>
              {showButton ? (
                <div className="w-full ">
                  {isActivePlan ? (
                    <div
                      role="button"
                      tabIndex={0}
                      onKeyDown={() => {}}
                      onClick={() => {}}
                      className="bg-blue500 text-white py-4 text-center rounded-2xl opacity-40 pointer-events-none"
                    >
                      <div className="w-full flex place-content-center gap-x-2">
                        <div className="self-center">Current Plan </div>
                        <div className="self-center">
                          <svg
                            width="25"
                            height="24"
                            viewBox="0 0 25 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M12.332 2.5C17.5659 2.5 21.832 6.76614 21.832 12C21.832 17.2339 17.5659 21.5 12.332 21.5C7.09817 21.5 2.83203 17.2339 2.83203 12C2.83203 6.76614 7.09817 2.5 12.332 2.5ZM17.4658 8.28613C16.9806 7.80092 16.1835 7.80092 15.6982 8.28613L10.9121 13.0723L8.96582 11.126C8.48059 10.6409 7.68348 10.6409 7.19824 11.126C6.71302 11.6112 6.7131 12.4083 7.19824 12.8936L10.0283 15.7236C10.261 15.9563 10.578 16.0898 10.9121 16.0898C11.2462 16.0898 11.5632 15.9563 11.7959 15.7236L17.4717 10.0479C17.9458 9.5574 17.9543 8.77464 17.4658 8.28613Z"
                              fill="white"
                              stroke="white"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onKeyDown={() => {}}
                      onClick={() => {
                        setPayForPlan(true);
                        localStorage.setItem("selectedPackage", id.toString());
                        localStorage.setItem(
                          "selectedPackagePeriod",
                          period.toString()
                        );
                        localStorage.setItem(
                          "selectedPackageName",
                          name.toString()
                        );
                        localStorage.setItem(
                          "selectedPackageCost",
                          cost.toString()
                        );
                        localStorage.setItem(
                          "selectedPackageSummary",
                          summary.toString()
                        );
                        localStorage.setItem(
                          "selectedPackageUsers",
                          numberOfUsers.toString()
                        );
                        localStorage.setItem(
                          "selectedPackageValue",
                          value.toString()
                        );
                      }}
                      className="bg-white text-blue500 py-4 text-center rounded-2xl border border-blue500"
                    >
                      Choose Plan
                    </div>
                  )}
                </div>
              ) : null}
              <div
                className={` w-full text-[#7B7B7B] leading-[150%] text-base mt-4`}
              >
                {summary}
              </div>
              <div className="">
                <div className="w-3/4 py-1 px-3 text-base text-center rounded-xl bg-[#EEE7F8] text-blue500">
                  {numberOfUsers > 998 ? "Unlimited" : numberOfUsers} Users
                </div>
              </div>
              <div className="w-full mt-[16px] mb-[24px] text-[#4856DD] leading-[120%] text-[48px] phone:text-[32px] font-bold ">
                <span>
                  £{cost}
                  <span className="text-[24px]">
                    /
                    {period === "monthly"
                      ? "month"
                      : period === "yearly"
                      ? "year"
                      : ""}
                  </span>
                </span>
              </div>

              <div className="w-full mt-8 flex font-bold flex-col gap-y-4 phone:mb-14 phone:pb-[24px]  text-base phone:text-[14px]">
                {offers.map((offer: any) => (
                  <div>
                    <div className="w-full flex">
                      <img
                        src="/icons/Small.svg"
                        width={22}
                        height={22}
                        alt="offerImage"
                      />
                      <span className=" ml-2 leading-[150%]">{offer.name}</span>
                    </div>
                    <div>
                      {offer.name.includes("eatures") ? (
                        <div className="ml-6 space-y-2">
                          {featuresSupported.map((feature: any) => (
                            <div className="w-full flex ml-4">
                              <div
                                className={`bg-black self-center rounded-full w-1 h-1`}
                              />
                              <div className="self-center ml-2 font-normal leading-[150%]">
                                {feature.name}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPackageCard;
