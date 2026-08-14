import { useEffect, useState } from "react";
import { getTenantCouponCode } from "src/pages/api/pricing";
import Moment from "react-moment";
import PlanPill from "@/admin/molecules/PlanPill";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { CouponDetailsProps } from "./CouponDetails.types";

function CouponDetails(Props: CouponDetailsProps): JSX.Element {
  const { tenant } = Props;
  const [coupon, setCoupon] = useState<any>("");

  useEffect(() => {
    getTenantCouponCode(tenant?.active_coupon, tenant?.account_id).then(
      (response) => {
        /*
      if (response?.data?.code === 200) {
        if (response?.data?.data?.active) {
          setCoupon(response.data.data);
          let discountedCostPre = 0;
          discountedCostPre =
            (response.data.data.percentage_discount / 100) * Number(cost);
          setDiscountedCost(String(Number(cost) - discountedCostPre));
        }
      }
        */
        if (response?.data?.code === 200) {
          setCoupon(response.data.data);
        }
      }
    );
  }, [tenant]);

  return (
    <div className="bg-white rounded-lg p-6 space-y-8">
      <div>
        <div className="space-y-6">
          <div>Your Coupon Details:</div>

          {coupon === "" ? (
            <LoadingState />
          ) : (
            <div className="border border-[rgba(198,203,244,1)] rounded-lg">
              <div className="bg-[rgba(237,238,252,0.2)] p-4 space-y-6">
                <div className="flex justify-between">
                  <PlanPill name={coupon?.plan?.name} />
                  <div>
                    <div className="flex gap-x-2">
                      <div>
                        <span className="text-2xl font-bold text-black800 ">
                          £{coupon?.plan?.cost}/
                        </span>
                        {coupon?.plan?.period}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white50 p-2 rounded-lg space-y-4">
                  <div className="flex gap-x-4">
                    <div className="self-center">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M19.5 12.5C19.5 11.12 20.62 10 22 10V9C22 5 21 4 17 4H7C3 4 2 5 2 9V9.5C3.38 9.5 4.5 10.62 4.5 12C4.5 13.38 3.38 14.5 2 14.5V15C2 19 3 20 7 20H17C21 20 22 19 22 15C20.62 15 19.5 13.88 19.5 12.5Z"
                          stroke="#979797"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 14.75L15 8.75"
                          stroke="#979797"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M14.9945 14.75H15.0035"
                          stroke="#979797"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M8.99451 9.25H9.00349"
                          stroke="#262626"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div
                      className={` ${
                        coupon?.active
                          ? "text-green500"
                          : coupon?.active
                          ? "text-red500"
                          : ""
                      }  font-bold self-center`}
                    >
                      {coupon?.active
                        ? "Active Coupon: "
                        : coupon?.active === false
                        ? "Expired Coupon: "
                        : ""}
                      {tenant?.active_coupon}
                    </div>
                    <div className="self-center">
                      <svg
                        width="24"
                        height="1"
                        viewBox="0 0 24 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M0 0.5H24"
                          stroke={
                            coupon?.active
                              ? "#4856DD"
                              : coupon?.active === false
                              ? "#FF352D"
                              : ""
                          }
                        />
                      </svg>
                    </div>
                    <div className="self-center">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 1.5C17.7861 1.5 22.5 6.21386 22.5 12C22.5 17.7861 17.7861 22.5 12 22.5C6.21386 22.5 1.5 17.7861 1.5 12C1.5 6.21386 6.21386 1.5 12 1.5ZM16.4268 8.99316C16.332 8.89848 16.168 8.89848 16.0732 8.99316L10.9336 14.1338L10.5801 14.4873L7.92676 11.834C7.83202 11.7392 7.66798 11.7392 7.57324 11.834C7.47891 11.9287 7.47874 12.0919 7.57324 12.1865L10.4033 15.0166C10.4506 15.0639 10.5142 15.0898 10.5801 15.0898C10.6459 15.0898 10.7096 15.0639 10.7568 15.0166L16.4209 9.35254C16.5266 9.24299 16.5182 9.08461 16.4268 8.99316Z"
                          fill={
                            coupon?.active
                              ? "#05AA4B"
                              : coupon?.active === false
                              ? "#FF352D"
                              : ""
                          }
                          stroke="white"
                        />
                      </svg>
                    </div>
                  </div>
                  {coupon?.active ? (
                    <div>
                      <div className="border-b py-2 space-y-4">
                        <div className="flex justify-between">
                          <div className="text-black600 text-base">
                            Discount:
                          </div>
                          <div className="text-green500">
                            {coupon?.coupon?.percentage_discount}% off
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <div className="text-black600 text-base">
                            Monthly Saving:
                          </div>
                          <div>
                            £
                            {coupon?.plan?.cost ??
                              0 -
                                (Number(coupon?.plan.cost ?? 0) -
                                  (Number(
                                    coupon?.coupon?.percentage_discount ?? 0
                                  ) /
                                    100) *
                                    Number(coupon?.plan?.cost ?? 0))}
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <div className="text-black600 text-base">
                            Duration:
                          </div>
                          <div>
                            {coupon?.coupon?.duration}{" "}
                            {coupon?.coupon?.duration > 1 ? "months" : "month"}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between py-4">
                        <div className="text-black600 text-base">
                          Total Savings:
                        </div>
                        <div className="text-green500">
                          £
                          {coupon?.duration ??
                            1 * Number(coupon?.plan?.cost ?? 1) -
                              (Number(coupon?.plan.cost ?? 1) -
                                (Number(
                                  coupon?.coupon?.percentage_discount ?? 1
                                ) /
                                  100) *
                                  Number(coupon?.plan?.cost ?? 1))}
                        </div>
                      </div>
                    </div>
                  ) : coupon?.active === false ? (
                    <div>
                      <div className="bg-[rgba(255,234,238,0.2)] border border-red500 rounded-lg p-2">
                        <div className="flex gap-x-2">
                          {coupon?.active === false ? (
                            <div>
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M12 9V14"
                                  stroke="#FC4409"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M11.9994 21.4103H5.93944C2.46944 21.4103 1.01944 18.9303 2.69944 15.9003L5.81944 10.2803L8.75944 5.00027C10.5394 1.79027 13.4594 1.79027 15.2394 5.00027L18.1794 10.2903L21.2994 15.9103C22.9794 18.9403 21.5194 21.4203 18.0594 21.4203H11.9994V21.4103Z"
                                  stroke="#FC4409"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M11.9961 17H12.0051"
                                  stroke="#FC4409"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          ) : null}

                          <div className="text-black600">
                            Downgraded to starter free
                          </div>
                        </div>
                        <div className="text-base space-y-2 mt-2 pl-3">
                          <div className="flex gap-x-4">
                            <div className="self-center rounded-full w-1 h-1 bg-black" />{" "}
                            <div>
                              Your {coupon?.coupon?.percentage_discount}% Coupon
                              code for {coupon?.coupon?.duration}-month{" "}
                              {coupon?.plan?.name} (£{coupon?.plan?.cost}/month)
                              expired.
                            </div>
                          </div>
                          <div className="flex gap-x-4">
                            <div className="self-center rounded-full w-1 h-1 bg-black" />
                            <div>
                              Your account was automatically downgraded to the
                              Starter Free plan on{" "}
                              <Moment format="MM-DD-YYYY">
                                {coupon?.expiration_date}
                              </Moment>
                              , after the coupon expired.
                            </div>
                          </div>
                          <div className="flex gap-x-4">
                            <div className="self-center rounded-full w-1 h-1 bg-black" />
                            <div>
                              To continue enjoying the features of this package,
                              please select your preferred package.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CouponDetails;
