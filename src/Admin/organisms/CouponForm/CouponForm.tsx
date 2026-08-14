import { useState, useEffect } from "react";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "src/Candidate/atoms/Button";
import { getCouponCode } from "src/pages/api/pricing";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import Router from "next/router";
import { CouponFormProps } from "./CouponForm.types";

function CouponForm(props: CouponFormProps): JSX.Element {
  const { setCoupon, setDiscount, cost } = props;

  const [code, setCode] = useState<any>();
  const [couponCode, setCouponCode] = useState<string>("");
  const [invalidCoupon, setInvalidCoupon] = useState<boolean>();
  const [couponApplied, setCouponApplied] = useState<boolean>();

  const evaluateCoupon = (event: any) => {
    event.preventDefault();
    if (couponApplied || invalidCoupon) {
      Router.reload();
    } else {
      // Verify validity of code
      getCouponCode(couponCode).then((response: any) => {
        if (response?.data?.code === 404) {
          setInvalidCoupon(true);
        } else if (response?.data?.code === 200) {
          if (response?.data?.data?.active) {
            setCode(response.data.data);
            setCoupon(response.data.data);
            let discountedCost = 0;
            discountedCost =
              (response.data.data.percentage_discount / 100) * Number(cost);
            setDiscount(String(Number(cost) - discountedCost));
            setCouponApplied(true);
            setInvalidCoupon(false);
            console.log("hello world", Number(cost) - discountedCost);
          }
        }
      });
    }
  };

  useEffect(() => {
    // evaluateCoupon(couponCode);
  }, [couponCode]);

  return (
    <div>
      <form
        className={`border rounded-lg px-4 py-6 shadow-md ${
          invalidCoupon
            ? "border-red500 bg-red50"
            : couponApplied
            ? "border border-blue500"
            : ""
        }`}
        onSubmit={evaluateCoupon}
      >
        <div className="">
          <div className="flex gap-x-4 pb-4">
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
            <div className="self-center text-lg font-bold">
              {invalidCoupon
                ? "Invalid Code"
                : couponApplied
                ? "Discount Applied"
                : "Have a Coupon Code?"}
            </div>
            <div className="self-center">
              <svg
                width="33"
                height="2"
                viewBox="0 0 33 2"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.5 1H32.5"
                  stroke={couponApplied ? "#4856DD" : "#FF4B4B"}
                />
              </svg>
            </div>
            <div className="self-center text-sm font-normal">
              {invalidCoupon ? (
                <div>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 1.5C17.7861 1.5 22.5 6.21386 22.5 12C22.5 17.7861 17.7861 22.5 12 22.5C6.21386 22.5 1.5 17.7861 1.5 12C1.5 6.21386 6.21386 1.5 12 1.5ZM15.0068 8.99316C14.9121 8.89845 14.7481 8.8985 14.6533 8.99316L12.3535 11.2939L12 11.6475L11.6465 11.2939L9.34668 8.99316C9.25193 8.8985 9.08788 8.89845 8.99316 8.99316C8.89845 9.08788 8.8985 9.25193 8.99316 9.34668L11.2939 11.6465L11.6475 12L11.2939 12.3535L8.99316 14.6533C8.8985 14.7481 8.89845 14.9121 8.99316 15.0068C9.04443 15.0581 9.10541 15.0801 9.16992 15.0801C9.23443 15.0801 9.2954 15.0581 9.34668 15.0068L11.6465 12.7061L12 12.3525L12.3535 12.7061L14.6533 15.0068C14.7046 15.0581 14.7656 15.0801 14.8301 15.0801C14.8946 15.0801 14.9556 15.0581 15.0068 15.0068C15.1015 14.9121 15.1015 14.7481 15.0068 14.6533L12.7061 12.3535L12.3525 12L12.7061 11.6465L15.0068 9.34668C15.1015 9.25193 15.1015 9.08788 15.0068 8.99316Z"
                      fill="#FF2728"
                      stroke="white"
                    />
                  </svg>
                </div>
              ) : couponApplied ? (
                <div>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 1.5C17.7861 1.5 22.5 6.21386 22.5 12C22.5 17.7861 17.7861 22.5 12 22.5C6.21386 22.5 1.5 17.7861 1.5 12C1.5 6.21386 6.21386 1.5 12 1.5ZM16.4268 8.99316C16.332 8.89848 16.168 8.89848 16.0732 8.99316L10.9336 14.1338L10.5801 14.4873L7.92676 11.834C7.83202 11.7392 7.66798 11.7392 7.57324 11.834C7.47891 11.9287 7.47874 12.0919 7.57324 12.1865L10.4033 15.0166C10.4506 15.0639 10.5142 15.0898 10.5801 15.0898C10.6459 15.0898 10.7096 15.0639 10.7568 15.0166L16.4209 9.35254C16.5266 9.24299 16.5182 9.08461 16.4268 8.99316Z"
                      fill="#05AA4B"
                      stroke="white"
                    />
                  </svg>
                </div>
              ) : (
                "Get Discounts."
              )}
            </div>
          </div>

          <div className="w-full space-y-4">
            <div className="w-full">
              <div className="w-full flex gap-x-4 phone:flex-col phone gap-y-1">
                <div className="w-full ">
                  <CrestAgileInput
                    id="cardOwnersName"
                    label="Add Coupon Code"
                    getInputedValue={setCouponCode}
                    width="full"
                    variant="text"
                    required={false}
                    placeholder="Enter code here(e.g. SAVE100)"
                  />
                </div>
                <div className="self-center mt-[22px] phone:w-full">
                  <Button
                    variant={
                      invalidCoupon
                        ? "primaryRed500"
                        : couponApplied
                        ? "secondaryRed500"
                        : "primaryBlue500"
                    }
                    type="submit"
                    width="full"
                  >
                    <ButtonText>
                      {invalidCoupon
                        ? "Retry"
                        : couponApplied
                        ? "Remove"
                        : "Apply"}
                    </ButtonText>
                  </Button>
                </div>
              </div>
            </div>
            {invalidCoupon ? (
              <div>
                <div className="bg-white rounded border-red500 flex gap-x-2 p-4">
                  <div className="self-center">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15.9995 2.16699C23.6222 2.16699 29.8333 8.37734 29.8335 16C29.8335 23.6228 23.6223 29.834 15.9995 29.834C8.37685 29.8338 2.1665 23.6227 2.1665 16C2.16668 8.37745 8.37696 2.16717 15.9995 2.16699ZM16.314 20.5684C16.1171 20.4864 15.8819 20.4863 15.6851 20.5684C15.5871 20.6092 15.4953 20.6659 15.4087 20.7402C15.3333 20.8277 15.2761 20.9205 15.2349 21.0195C15.1895 21.1283 15.1665 21.2365 15.1665 21.334C15.1665 21.4069 15.1791 21.4858 15.2046 21.5664L15.2349 21.6484L15.2397 21.6611C15.2762 21.7557 15.3276 21.833 15.4106 21.9277C15.4968 22.0014 15.5877 22.058 15.6851 22.0986C15.7938 22.1439 15.9021 22.1669 15.9995 22.167C16.097 22.167 16.2052 22.1439 16.314 22.0986C16.4122 22.0577 16.5035 22.0003 16.5903 21.9258C16.6725 21.8318 16.7241 21.7552 16.7603 21.6611L16.7651 21.6475C16.8103 21.5389 16.8334 21.4312 16.8335 21.334C16.8335 21.2366 16.8104 21.1283 16.7651 21.0195C16.724 20.9208 16.6664 20.8284 16.5913 20.7412C16.5044 20.6666 16.4123 20.6093 16.314 20.5684ZM15.9995 10.167C15.7291 10.1672 15.4995 10.3966 15.4995 10.667V17.334C15.4997 17.6043 15.7292 17.8338 15.9995 17.834C16.2699 17.834 16.4993 17.6044 16.4995 17.334V10.667C16.4995 10.3965 16.27 10.167 15.9995 10.167Z"
                        fill="#FF2728"
                        stroke="white"
                      />
                    </svg>
                  </div>
                  <div className="self-center text-red500">
                    <div className="font-bold">Invalid Coupon Code</div>
                    <div>Please check the code and try again</div>
                  </div>
                </div>
              </div>
            ) : couponApplied ? (
              <div>
                <div className="bg-white rounded border border-green500 flex gap-x-2 p-4">
                  <div className="self-center">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15.9995 2.1665C23.6222 2.1665 29.8333 8.37685 29.8335 15.9995C29.8335 23.6223 23.6223 29.8335 15.9995 29.8335C8.37685 29.8333 2.1665 23.6222 2.1665 15.9995C2.16668 8.37696 8.37696 2.16668 15.9995 2.1665ZM22.02 11.8735C21.8286 11.6821 21.5044 11.6821 21.313 11.8735L14.4604 18.7271L14.1069 19.0806L10.686 15.6597C10.4946 15.4686 10.1713 15.4685 9.97998 15.6597C9.78858 15.8511 9.78858 16.1753 9.97998 16.3667L13.7534 20.1392C13.8474 20.2331 13.9744 20.2866 14.1069 20.2866C14.2393 20.2865 14.3656 20.233 14.4595 20.1392L22.0142 12.5845C22.2158 12.375 22.2077 12.0615 22.02 11.8735Z"
                        fill="#05AA4B"
                        stroke="white"
                      />
                    </svg>
                  </div>
                  <div className="self-center text-green500">
                    <div className="font-bold">
                      Code {`'${couponCode}'`} applied -{" "}
                      {code.percentage_discount}% off{" "}
                    </div>
                    <div>
                      Applies for the next {code.duration}{" "}
                      {code.duration > 1 ? "months" : "month"} subscription
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </form>
    </div>
  );
}

export default CouponForm;
