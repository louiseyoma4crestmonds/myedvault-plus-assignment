import { useEffect, useState } from "react";
import Loading from "src/Candidate/atoms/Loading";
import PaymentForm from "@/admin/organisms/PaymentForm";
import PaymentSummary from "@/admin/organisms/PlanSummary";
import SelectedFile from "@/admin/organisms/SelectedFile";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import Button from "@/admin/atoms/Button";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import { createPaymentIntent } from "./api/pricing";
import HomeHeader from "./seoComponent";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY !== undefined
    ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    : ""
);

function CodeStudio(): JSX.Element {
  const [clientSecret, setClientSecret] = useState<string>("");

  useEffect(() => {
    if (clientSecret === "") {
      createPaymentIntent(
        "eyomao@gmail.com",
        "Louis",
        "ededet",
        1,
        false,
        ""
      ).then((res) => {
        setClientSecret(res.data.clientSecrete);
      });
    }
  });

  return (
    <>
      <HomeHeader title="Codestudio" />
      <div className="px-2 space-y-8">
        <div className="w-full">
          <div className="inset-50 z-50 space-y-6  w-full laptop:w-3/5 bg-white border rounded-lg h-[389px]  laptop:h-[550px] overflow-y-scroll no-scrollbar  p-4 absolute bottom-0 laptop:top-[50px] laptop:bottom-[150px] laptop:left-[300px] laptop:right-[50px] ">
            <div className="flex font-bold justify-between border-b  py-2">
              <div className="text-white">.</div>
              <div>
                {/*
              <CloseButton
                onclick={() => {
                  setShowPaymentModal(false);
                }}
              /> */}
              </div>
            </div>
            <div className="w-full flex place-content-center text-center">
              <div className="w-3/4 space-y-8 self-center">
                <div className="flex place-content-center">
                  <svg
                    width="97"
                    height="96"
                    viewBox="0 0 97 96"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M65.26 8.00024H31.74C17.18 8.00024 8.5 16.6802 8.5 31.2402V64.7202C8.5 79.3202 17.18 88.0002 31.74 88.0002H65.22C79.78 88.0002 88.46 79.3202 88.46 64.7602V31.2402C88.5 16.6802 79.82 8.00024 65.26 8.00024ZM67.62 38.8002L44.94 61.4802C44.38 62.0402 43.62 62.3602 42.82 62.3602C42.02 62.3602 41.26 62.0402 40.7 61.4802L29.38 50.1602C28.22 49.0002 28.22 47.0802 29.38 45.9202C30.54 44.7602 32.46 44.7602 33.62 45.9202L42.82 55.1202L63.38 34.5602C64.54 33.4002 66.46 33.4002 67.62 34.5602C68.78 35.7202 68.78 37.6002 67.62 38.8002Z"
                      fill="#43B765"
                    />
                  </svg>
                </div>
                <div className="font-bold text-3xl text-green500">
                  Payment Successful
                </div>
                <div>
                  Your payment of £{30} has been processed. You have switched to
                  the {"selectedPackageName"}! Enjoy new features of a{" "}
                  {"selectedPackageName"}.
                </div>

                <div className="w-full border border-2 border-dashed" />

                <div className="space-y-12">
                  <div className="text-left space-y-4 text-base text-[#919191]">
                    <div className="text-lg text-black600">Plan Details</div>
                    <div className="flex justify-between">
                      <div>Payment for:</div>
                      <div className="font-bold text-lg text-blue500">
                        BASIC PLAN - MONTHLY
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <div>Monthly Auto Renewal</div>
                      <div className="font-bold text-lg text-blue500">Yes</div>
                    </div>
                  </div>
                  <Button
                    variant="primaryBlue500"
                    width="large"
                    onClick={() => {}}
                  >
                    <ButtonText>Done</ButtonText>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="font-medium text-2xl text-black800">
          Confirm Your Plan Setup with Payment!
        </div>
        <div className="text-black600 text-sm">
          Pay to activate your account and start delivering impactful learning
          experiences.
        </div>

        <div>
          <div className="w-full">
            {clientSecret === "" ? <Loading loadingState="" /> : <div />}
            {clientSecret && (
              <Elements stripe={stripePromise}>
                <PaymentForm
                  cost={30}
                  period="monthly"
                  clientSecret={clientSecret}
                  firstName="Louis"
                  surname="Eyoma"
                  email="eyomao@gmail.com"
                  getPaymentStatus={() => {}}
                  handleClick={() => {}}
                />
              </Elements>
            )}
          </div>
        </div>
        <div>
          <PaymentSummary
            handleClick={() => {}}
            name="Basic Plan"
            planId={1}
            cost="30"
            period="yearly"
          />
        </div>

        <SelectedFile
          uploading
          progress={40}
          handleDelete={() => {}}
          timeLeft={300}
          showCancelButton={false}
          showTitle={false}
          fileName={
            "Hw to get away with murdddddddddddddddddddddddddddddddddddddddddddddddddddddddderhhddddddddddddddddddddddddddddddddddsssssssssssssssssssssssssssssssssssssssssss"
          }
          type={"image/png"}
          alreadyUploaded={"246565"}
          totalToUpload={"6778899"}
          fileSize={"24mb"}
          handleClick={() => {}}
          handleFileChange={() => {}}
        />
      </div>
    </>
  );
}

export default CodeStudio;
