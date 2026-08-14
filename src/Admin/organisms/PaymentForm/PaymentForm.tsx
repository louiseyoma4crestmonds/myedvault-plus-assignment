import { useState, useEffect } from "react";
import Router from "next/router";
import Image from "next/image";
import Loading from "src/Candidate/atoms/Loading";
import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import StripeErrorModal from "src/SharedComponents/molecules/StripeErrorModal/StripeErrorModal";
import { PaymentFormProps } from "./PaymentForm.types";
import cards from "../../../../public/vectors/cards.png";

function PaymentForm(props: PaymentFormProps): JSX.Element {
  const {
    clientSecret,
    handleClick,
    firstName,
    surname,
    cost,
    getPaymentStatus,
  } = props;
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [autoRenew, setAutoRenew] = useState<any>([]);
  const [tnc, setTnc] = useState<any>([]);

  useEffect(() => {
    const localStorageEmail = localStorage.getItem("email");

    if (localStorageEmail === null) {
      if (Router?.query?.email !== undefined) {
        setEmail(Router?.query?.email.toString());
      }
    } else {
      setEmail(localStorageEmail);
    }
  }, []);

  const handleSubmit = async (event: any) => {
    // We don't want to let default form submission happen here,
    // which would refresh the page.
    event.preventDefault();

    setIsLoading(true);

    const cardElement = elements?.getElement(CardNumberElement);

    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    if (clientSecret !== undefined) {
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement || { token: clientSecret },
          billing_details: {
            name: firstName + " " + surname,
            email: email,
          },
        },
      });

      if (result.error) {
        // Show error to your customer (for example, insufficient funds)
        const errorMsg = result.error.message ?? "";
        setMessage(errorMsg);
        setShowErrorModal(true);
        getPaymentStatus(errorMsg);
        setIsLoading(false);

        /*
        setTimeout(() => {
          Router.push({
            pathname: redirectUrl,
          });
        }, 2000);
        */
      } else if (result.paymentIntent.status === "succeeded") {
        // The payment has been processed!
        setIsLoading(false);
        getPaymentStatus("success");
        handleClick(true);
      } else {
        getPaymentStatus("failure");
      }
    }
  };

  return (
    <div>
      <StripeErrorModal
        isOpen={showErrorModal}
        message={message}
        onClose={() => setShowErrorModal(false)}
      />
      <form
        className="border border-2 rounded-lg px-4 py-6 shadow-md"
        onSubmit={handleSubmit}
      >
        <div className="">
          <div className="flex justify-between border-b pb-4">
            <div className="self-center">
              <svg
                width="16"
                height="20"
                viewBox="0 0 16 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.9996 7.97582H13.5458V5.64885C13.5458 5.64842 13.546 5.64828 13.546 5.64785C13.546 2.59358 11.0608 0.108521 8.00629 0.108521C4.95187 0.108521 2.46696 2.59355 2.46696 5.64785V7.97581H1.01278C0.900156 7.97581 0.8086 8.06722 0.8086 8.17999V17.575C0.808458 18.3532 0.808174 18.9151 1.09095 19.3148C1.38525 19.731 1.94866 19.9085 2.9744 19.9085H13.0372C14.0631 19.9085 14.6266 19.731 14.9211 19.3145C15.204 18.9148 15.2039 18.3527 15.2036 17.5746V8.18028C15.2036 8.06751 15.1122 7.9761 14.9995 7.9761L14.9996 7.97582ZM2.87517 5.64786C2.87517 2.81857 5.17692 0.516775 8.00625 0.516775C10.8354 0.516775 13.137 2.81798 13.1377 5.64713C13.1377 5.64728 13.1376 5.6477 13.1376 5.64799V7.97595H12.5028V5.64985C12.5028 5.64928 12.5032 5.64856 12.5032 5.64785C12.5032 3.16851 10.4861 1.15173 8.00676 1.15173C5.52786 1.15173 3.511 3.168 3.51063 5.64676C3.51063 5.64719 3.51049 5.64733 3.51049 5.64776V7.97572H2.87589L2.87575 5.64805L2.87517 5.64786ZM3.91812 7.97582V5.64885C3.91812 5.64842 3.91826 5.64828 3.91826 5.64785C3.91826 3.39377 5.75203 1.55997 8.00614 1.55997C10.2598 1.55997 12.0933 3.39272 12.0944 5.64639C12.0944 5.64696 12.094 5.64739 12.094 5.64796V7.97592L3.91812 7.97582ZM14.7952 17.5746C14.7953 18.2771 14.7956 18.785 14.5876 19.0788C14.3787 19.3741 13.9148 19.5001 13.0369 19.5001H2.97412C2.09662 19.5001 1.63301 19.3741 1.424 19.0788C1.21641 18.7852 1.21641 18.2774 1.21655 17.575V17.5114L1.21669 8.38428H14.7951V17.5748L14.7952 17.5746Z"
                  fill="#262626"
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

          <div className="">
            <div>
              <div className="py-4 space-y-4">
                <div>
                  <div className="text-sm font-normal text-white900">
                    Name <span className="text-red500">*</span>
                  </div>
                  <CrestAgileInput
                    id="cardOwnersName"
                    label=""
                    getInputedValue={() => {}}
                    width="full"
                    variant="text"
                    required={false}
                    placeholder="Enter your fullname"
                  />
                </div>
                <div>
                  <div className="block mb-1 text-sm text-white900">
                    Card Number <span className="text-red500">*</span>
                  </div>
                  <div
                    id="cardOwnersName"
                    className="flex justify-between place-content-center p-1 border rounded-lg bg-[#FAFAFA]"
                  >
                    <div className="self-center w-3/4">
                      <CardNumberElement
                        options={{
                          style: {
                            base: { fontSize: "16px", color: "#000000" },
                            invalid: { color: "#9e2146" },
                          },
                        }}
                      />
                    </div>

                    <div className="w-1/4 self-center">
                      <div className="mt-2">
                        <Image src={cards} alt="visa" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full flex gap-3">
                  <div className="w-1/2">
                    <div className="block mb-1 text-sm text-gray-600">
                      Expiry Date <span className="text-red500">*</span>
                    </div>
                    <div
                      id="cardExpiryElement"
                      className="border rounded-lg px-3 py-2"
                    >
                      <CardExpiryElement
                        options={{
                          style: {
                            base: {
                              fontSize: "16px",
                              color: "#000000",
                            },
                          },
                        }}
                      />
                    </div>
                  </div>

                  <div className="w-1/2">
                    <div className="block mb-1 text-sm text-gray-600">
                      CVV <span className="text-red500">*</span>
                    </div>
                    <div
                      id="cardCvcElement"
                      className="border rounded-lg px-3 py-2"
                    >
                      <CardCvcElement
                        options={{
                          style: {
                            base: {
                              fontSize: "16px",
                              color: "#000000",
                            },
                          },
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="w-full text-black600 mt-4">
            <div className="text-sm ">By clicking pay...</div>
          </div>

          <div className="text-sm flex gap-x-2">
            <div className="self-center">
              <CheckBox
                state="default"
                getCheckedElement={setTnc}
                checked={false}
              />
            </div>
            <div className="self-center">
              You have agreed to MyEdVault{" "}
              <span className="text-blue500 underline">
                TERMS AND CONDITIONS
              </span>
            </div>
          </div>
          <div className="text-sm flex gap-x-2">
            <div className="self-center">
              <CheckBox
                state="default"
                getCheckedElement={setAutoRenew}
                checked={false}
              />
            </div>
            <div className="self-center">
              It means you agree to auto-renewal of your subscription
            </div>
          </div>

          <div className="mt-6 flex gap-x-4 phone:flex-col phone:flex-col-reverse phone:gap-y-4 place-content-center ">
            <div className="w-full  laptop:w-3/12 desktop:w-3/12">
              <Button
                width="full"
                variant="secondaryBlue500"
                onClick={() => {}}
              >
                <div className="w-full text-center">Back</div>
              </Button>
            </div>
            <div
              className={`w-full  laptop:w-3/12 desktop:w-3/12 ${
                tnc[1] && autoRenew[1] ? "" : "pointer-events-none opacity-40"
              }`}
            >
              {isLoading ? (
                <Loading loadingState="" />
              ) : (
                <button type="submit" disabled={!stripe} className="w-full">
                  {isLoading ? (
                    <Loading loadingState="" />
                  ) : (
                    <Button width="full" variant="primaryBlue500">
                      <div className="w-full text-center">Pay &#163;{cost}</div>
                    </Button>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PaymentForm;
