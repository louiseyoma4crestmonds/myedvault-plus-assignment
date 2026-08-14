import RoundedRightTick from "src/Candidate/atoms/Icons/roundedRightTick";
import { NoPaymentRequiredProps } from "./NoPaymentRequired.types";

function NoPaymentRequired(props: NoPaymentRequiredProps): JSX.Element {
  const { duration } = props;

  return (
    <div>
      <form className={`border rounded-lg p-8 shadow-md`} onSubmit={() => {}}>
        <div className="space-y-4">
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
                  d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10"
                  stroke="#979797"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 18.5C13.3807 18.5 14.5 17.3807 14.5 16C14.5 14.6193 13.3807 13.5 12 13.5C10.6193 13.5 9.5 14.6193 9.5 16C9.5 17.3807 10.6193 18.5 12 18.5Z"
                  stroke="#979797"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 22H7C3 22 2 21 2 17V15C2 11 3 10 7 10H17C21 10 22 11 22 15V17C22 21 21 22 17 22Z"
                  stroke="#979797"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="self-center text-lg font-bold">Bank Card</div>
            <div className="self-center">
              <svg
                width="33"
                height="2"
                viewBox="0 0 33 2"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0.5 1H32.5" stroke="#FF4B4B" />
              </svg>
            </div>
            <div className="self-center text-sm font-normal">
              Secured Payment
            </div>
          </div>

          <div className="w-full flex place-content-center bg-white100 p-8 rounded">
            <div className="self-center text-center space-y-4">
              <div className="w-full flex place-content-center">
                <RoundedRightTick variant="primary" />
              </div>
              <div>No Card Details Required</div>
              <div>
                Your coupon covers the entire subscription cost for the first{" "}
                {duration}
                {duration > 1 ? " months" : " month"} starting from the date
                your account is opened.
              </div>
            </div>
          </div>
          <div className="w-full border-b border-b-white300" />
          <div>
            <div className="p-4 bg-[#EDEEFC] w-full rounded space-y-4">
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
                  Important Notice
                </div>
              </div>
              <div className="space-y-3 font-medium">
                <div className="flex gap-x-2">
                  <div className="self-center">
                    <div className="w-1 h-1 rounded-full bg-black" />{" "}
                  </div>
                  <div>
                    To continue enjoying the features of this package after your
                    free {duration}-{duration > 1 ? "months" : "month"} access,
                    please ensure you add a payment method on or before the
                    expiration of the free {duration > 1 ? " months" : " month"}
                    duration.
                  </div>
                </div>
                <div className="flex gap-x-2">
                  <div className="self-center">
                    <div className="w-1 h-1 rounded-full bg-black" />{" "}
                  </div>
                  <div>
                    If no payment method is added, your account will be
                    automatically downgraded to the Starter Free package.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default NoPaymentRequired;
