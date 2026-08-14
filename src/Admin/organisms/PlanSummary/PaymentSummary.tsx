import { useState, useEffect } from "react";
import { getPackageFeatures, getPackageOffers } from "src/pages/api/pricing";
import { PaymentSummaryProps } from "./PaymentSummary.types";

function PaymentSummary(props: PaymentSummaryProps): JSX.Element {
  const { planId, name, cost = 0, period = "month", coupon } = props;
  const [offers, setOffers] = useState([]);
  const [featuresSupported, setFeaturesSupported] = useState([]);

  console.log("Coupon: ", coupon);

  useEffect(() => {
    getPackageOffers(planId).then((response) => {
      setOffers(response.data.data[0]);
    });
    getPackageFeatures(planId).then((response) => {
      setFeaturesSupported(response.data.data[0]);
    });
  }, []);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-2 border-blue500">
        <div className="w-full bg-blue500 rounded-t-lg text-center text-white py-2 text-xl font-medium ">
          Plan Summary
        </div>
        <div className="p-4 space-y-4">
          <div className="text-xl font-bold text-blue500 text-center bg-[#EDEEFC] py-2 px-4 rounded-lg">
            {name}
          </div>

          <div className="text-center border-b pb-2">
            <span className=" text-4xl font-bold">
              £
              {coupon
                ? Number(cost) -
                  (coupon.percentage_discount / 100) * Number(cost)
                : cost}
            </span>
            <span className="text-lg font-normal">/{period}</span>
          </div>
          {coupon ? (
            <div className="w-full flex place-content-center">
              <div className="flex gap-x-2 text-sm">
                <div className="self-center border p-2 rounded bg-red50 text-red500 line-through">
                  <span className="font-bold">£{cost}</span>/{period}
                </div>
                <div className="self-center text-xs p-2 rounded bg-green50 text-green500">
                  💰Saving{" "}
                  <span className="font-bold">
                    £
                    {Number(cost) -
                      (Number(cost) -
                        ((coupon?.percentage_discount ?? 0) / 100) *
                          Number(cost))}
                  </span>
                  /{period}
                  <br /> For the next {coupon?.duration ?? 1}{" "}
                  {coupon?.duration > 1 ? "months" : "month"}
                </div>
              </div>
            </div>
          ) : null}

          <div className="pb-2 space-y-3">
            <div className="text-lg text-black600">Features:</div>
            <div className="space-y-4">
              {offers.map((offer: any) => (
                <div>
                  <div className="w-full flex">
                    <img
                      src="/icons/Small.svg"
                      width={22}
                      height={22}
                      alt="small"
                    />
                    <span className=" ml-2 leading-[150%]">{offer.name}</span>
                  </div>
                  <div>
                    {offer.name.includes("eatures") ? (
                      <div className="ml-6 space-y-1">
                        {featuresSupported.map((feature: any) => (
                          <div className="w-full flex ml-4">
                            <div
                              className={`${
                                name.toLowerCase() !== "basic plan"
                                  ? "bg-black"
                                  : "bg-white"
                              } self-center rounded-full w-1 h-1`}
                            />
                            <div className="text-black600 self-center ml-2 font-normal leading-[150%]">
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
      <div className=" bg-black800 rounded text-white p-4">
        <div className="flex justify-between p-2 text-5xl">
          <div className="font-medium text-2xl">You Pay:</div>
          <div className=" font-bold">
            <span>£</span>
            {coupon ? (
              <span>
                {Number(cost) -
                  ((coupon?.percentage_discount ?? 0) / 100) * Number(cost)}
              </span>
            ) : (
              <span>{cost}</span>
            )}
          </div>
        </div>
        {coupon ? (
          <div className="border-t">
            <div className="flex justify-between p-2">
              <div className="font-normal text-lg text-white500">
                Original Price:
              </div>
              <div className="text-2xl font-bold line-through text-white50">
                <span>£</span>
                <span>{cost}</span>
              </div>
            </div>
            <div className="flex justify-between p-2 border-b text-white500">
              <div className="font-normal text-lg">
                Discount ({coupon?.percentage_discount}%):
              </div>
              <div className="text-2xl font-bold text-white50">
                <span>£</span>
                <span>
                  {Number(cost) -
                    (Number(cost) -
                      ((coupon?.percentage_discount ?? 0) / 100) *
                        Number(cost))}
                </span>
              </div>
            </div>
            <div className="w-full flex gap-x-2 py-4 place-content-center">
              <div className="self-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.99902 1.16663C14.8667 1.16663 18.8328 5.13197 18.833 9.99963C18.833 14.8674 14.8668 18.8336 9.99902 18.8336C5.13136 18.8334 1.16602 14.8673 1.16602 9.99963C1.16619 5.13208 5.13147 1.1668 9.99902 1.16663ZM13.541 7.51917C13.5053 7.51917 13.4746 7.53193 13.4531 7.55334L8.81641 12.1901L8.46289 11.8365L6.5459 9.92053C6.52444 9.89907 6.49372 9.88546 6.45801 9.88538C6.42216 9.88538 6.39067 9.89901 6.36914 9.92053C6.34784 9.94204 6.33496 9.97279 6.33496 10.0084C6.33499 10.0441 6.34779 10.0748 6.36914 10.0963L8.72754 12.4547C8.75151 12.4787 8.78385 12.4918 8.81641 12.4918C8.84882 12.4917 8.88042 12.4786 8.9043 12.4547L13.623 7.73596C13.6806 7.67641 13.6721 7.59651 13.6289 7.55334C13.6074 7.53193 13.5768 7.51917 13.541 7.51917Z"
                    fill="#05AA4B"
                    stroke="white"
                  />
                </svg>
              </div>
              <div className="text-sm text-center text-white500">
                Discount applies to the next {coupon?.duration}{" "}
                {coupon?.duration > 1 ? "months" : "month"}{" "}
                {coupon?.duration > 1 ? "subscriptions" : "subscription"}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default PaymentSummary;
