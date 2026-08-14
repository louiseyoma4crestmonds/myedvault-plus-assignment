import { useEffect, useState } from "react";
import Button from "@/admin/atoms/Button";
import PlanPill from "@/admin/molecules/PlanPill";
import { getTenantCouponCode } from "src/pages/api/pricing";
import { UsersCurrentPlanProps } from "./UsersCurrentPlan.types";

function UsersCurrentPlan(Props: UsersCurrentPlanProps): JSX.Element {
  const {
    plan = "default",
    period,
    cost = "299",
    viewPlanDetails,
    tenant,
    downgradeDaysLeft,
    handelCancelDowngrade,
    changePlan,
    planDescription = "Suitable for large-scale operations requiring advanced features.",
  } = Props;

  const [discountedCost, setDiscountedCost] = useState<any>(cost);
  const [coupon, setCoupon] = useState<any>();

  const monthsLeft =
    (new Date(coupon?.expiration_date).getFullYear() -
      new Date().getFullYear()) *
      12 +
    (new Date(coupon?.expiration_date).getMonth() - new Date().getMonth());

  // Lets find out if user has a coupon code that is not none
  useEffect(() => {
    /*
    getCouponCode(tenant?.active_coupon).then((response) => {
      if (response?.data?.code === 200) {
        if (response?.data?.data?.active) {
          setCoupon(response.data.data);
          let discountedCostPre = 0;
          discountedCostPre =
            (response.data.data.percentage_discount / 100) * Number(cost);
          setDiscountedCost(String(Number(cost) - discountedCostPre));
        }
      }
    });
    */
    getTenantCouponCode(tenant?.active_coupon, tenant?.account_id).then(
      (response) => {
        console.log("sage: ", response);
        if (response?.data?.code === 200) {
          if (response?.data?.data?.coupon?.active) {
            setCoupon(response?.data?.data);
            let discountedCostPre = 0;
            discountedCostPre =
              ((response?.data?.data?.coupon?.percentage_discount ?? 1) / 100) *
              Number(cost);
            setDiscountedCost(String(Number(cost) - discountedCostPre));
          }
        }
      }
    );
  }, [tenant]);

  return (
    <div className="bg-white rounded-lg p-6 space-y-8">
      <div>
        <div className="space-y-6">
          <div>You are currently on:</div>
          <div className="flex justify-between">
            <PlanPill name={plan} />
            <div className="self-center text-base font-medium text-black700 space-y-2">
              <div className="flex gap-x-2">
                {tenant?.active_coupon !== "NONE" ? (
                  <div>
                    <span className="text-2xl font-bold text-black500 line-through">
                      £{cost}
                    </span>
                  </div>
                ) : null}

                {tenant?.active_coupon !== "NONE" ? (
                  <div>
                    <span className="text-2xl font-bold text-black800">
                      £{discountedCost}
                    </span>
                    /{period}
                  </div>
                ) : (
                  <div>
                    <span className="text-2xl font-bold text-black800">
                      £{cost}
                    </span>
                    /{period}
                  </div>
                )}
              </div>
              {tenant?.active_coupon !== "NONE" ? (
                <div className="flex gap-x-4 text-xs">
                  <div>
                    <div className="text-green500 bg-green50 p-1 rounded">
                      {coupon?.coupon?.percentage_discount}% off
                    </div>
                  </div>
                  <div>
                    <div className="text-primaryOne500 bg-primaryOne50 p-1 rounded">
                      {monthsLeft} of {coupon?.coupon?.duration}{" "}
                      {coupon?.coupon?.duration > 1 ? "months" : "month"} left
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
          <div className="text-black500">{planDescription}</div>
          <hr />
          <div className="flex gap-x-4">
            <div>
              <Button
                onClick={() => {
                  viewPlanDetails(true);
                }}
                variant="secondaryBlue500"
              >
                View package details
              </Button>
            </div>
            <div>
              <Button
                onClick={() => {
                  changePlan(true);
                }}
                variant="primaryBlue500"
              >
                Change Package
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div>
        {tenant?.wants_downgrade ? (
          <div className="p-4 bg-[#FFEAEE] w-full rounded-lg space-y-4">
            <div className="flex gap-x-2">
              <div className="self-center">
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
                    d="M11.9994 21.41H5.93944C2.46944 21.41 1.01944 18.93 2.69944 15.9L5.81944 10.28L8.75944 5.00003C10.5394 1.79003 13.4594 1.79003 15.2394 5.00003L18.1794 10.29L21.2994 15.91C22.9794 18.94 21.5194 21.42 18.0594 21.42H11.9994V21.41Z"
                    stroke="#FC4409"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.9922 17H12.0012"
                    stroke="#FC4409"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="self-center font-bold text-black600">
                {downgradeDaysLeft} days until Downgrade takes effects
              </div>
            </div>
            <div className="space-y-3 font-medium">
              <div className="flex gap-x-2">
                <div className="self-center">
                  <div className="w-1 h-1 rounded-full bg-black" />{" "}
                </div>
                <div>
                  You can cancel your downgrade anytime before your current
                  subscription or grace period ends. If you want to proceed,
                  just click the Cancel Downgrade button below.
                </div>
              </div>
              <div className="flex gap-x-2">
                <div className="self-center">
                  <div className="w-1 h-1 rounded-full bg-black" />{" "}
                </div>
                <div>
                  You can cancel your downgrade anytime before your current
                  active subscription ends.
                </div>
              </div>
              <div className="flex gap-x-2">
                <div className="self-center">
                  <div className="w-1 h-1 rounded-full bg-black" />{" "}
                </div>
                <div>
                  You can reach out to support for any further questions
                  <span
                    className="text-blue500 underline cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={() => {
                      if (window.Tawk_API) {
                        window.Tawk_API.showWidget();
                        window.Tawk_API.maximize();
                      }
                    }}
                    onClick={() => {
                      if (window.Tawk_API) {
                        window.Tawk_API.showWidget();
                        window.Tawk_API.maximize();
                      }
                    }}
                  >
                    {" "}
                    Contact Support
                  </span>
                </div>
              </div>
            </div>
            <div>
              <Button
                onClick={() => {
                  handelCancelDowngrade(true);
                }}
                variant="primaryRed500"
              >
                Cancel Downgrade
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default UsersCurrentPlan;
