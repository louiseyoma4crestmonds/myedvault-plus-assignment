import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Loading from "src/Candidate/atoms/Loading";
import AdminOnboardingBottomArea from "@/admin/molecules/AdminOnboardingBottomArea";
import LandingPageNavArea from "@/admin/molecules/LandingPageComponents/LandingPageNavArea";
import Trailer from "@/sharedComponents/molecules/Trailer";
import AccountInformation from "@/admin/organisms/AccountInformation";
import CompanyInformation from "@/admin/organisms/CompanyInformation";
import AccountVerification from "@/admin/organisms/AccountVerification";
import PaymentForm from "@/admin/organisms/PaymentForm";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CreateAccountSuccessModal from "@/admin/molecules/ContactUsBackground/CreateAccountSuccessModal";
import PaymentSummary from "@/admin/organisms/PlanSummary";
import CouponForm from "@/admin/organisms/CouponForm";
import NoPaymentRequired from "@/admin/organisms/NoPaymentRequired";
import Button from "@/admin/atoms/Button";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import {
  createPaymentIntent,
  handleSuccessfulCouponPayment,
} from "../api/pricing";
import { getMinifiedUser } from "../api/user";
import HomeHeader from "../seoComponent";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY !== undefined
    ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    : ""
);

function SubscriptionScreen(): JSX.Element {
  const router = useRouter();
  const { subscriptionScreen } = router.query;
  const [clientSecret, setClientSecret] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [cost, setCost] = useState<string>("");
  const [coupon, setCoupon] = useState<any>();
  const [costAfterDiscount, setCostAfterDiscount] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [period, setPeriod] = useState<string>("");
  const [paymentStatus, setPaymentStatus] = useState<string>("");
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [selectedPackageName, setSelectedPackageName] = useState<string>("");
  const [existingUser, setExistingUser] = useState<any>();
  const [possibleRoutes, setPossibleRoutes] = useState([
    { route: "account-information", id: 1 },
    { route: "company-setup", id: 2 },
    { route: "account-verification", id: 3 },
    { route: "payment", id: 4 },
  ]);
  /* const [autoRenew, setAutoRenew] = useState<any>([]); */
  const [tnc, setTnc] = useState<any>([]);

  useEffect(() => {
    const localStorageEmail = localStorage.getItem("email");
    const localStorageSelectedPackage = localStorage.getItem("selectedPackage");
    const localStoragePackageCost = localStorage.getItem("selectedPackageCost");
    const localStoragePackageName = localStorage.getItem("selectedPackageName");
    const localStoragePassword = localStorage.getItem("password");
    const localStoragePackagePeriod = localStorage.getItem(
      "selectedPackagePeriod"
    );

    setCost(localStoragePackageCost ?? "");
    setPeriod(localStoragePackagePeriod ?? "");
    setPassword(localStoragePassword ?? "");
    setSelectedPackageName(localStoragePackageName ?? "");

    if (localStorageEmail === null) {
      if (router?.query?.email !== undefined) {
        setEmail(router?.query?.email.toString());
      }
    } else {
      setEmail(localStorageEmail);
    }

    if (localStorageSelectedPackage === null) {
      if (router?.query?.selectedPackage !== undefined) {
        setSelectedPackage(router?.query?.selectedPackage.toString());
      }
    } else {
      setSelectedPackage(localStorageSelectedPackage);
    }
    if (selectedPackageName === "Starter Free") {
      setPossibleRoutes([
        { route: "account-information", id: 1 },
        { route: "company-setup", id: 2 },
        { route: "account-verification", id: 3 },
      ]);
    }
  }, [router.query.subscriptionScreen, selectedPackageName]);

  useEffect(() => {
    const localStorageEmail = localStorage.getItem("email");
    if (localStorageEmail !== null) {
      try {
        getMinifiedUser(localStorageEmail)
          .then((response: any) => {
            setExistingUser(response?.data?.data);
          })
          .catch();
      } catch (error) {
        console.log(error);
      }
    }
  }, [router.query.subscriptionScreen]);

  useEffect(() => {
    if (router.query.subscriptionScreen === "payment") {
      createPaymentIntent(
        email,
        "",
        "",
        Number(selectedPackage),
        true,
        "undefined"
      ).then((res) => {
        setClientSecret(res.data.clientSecrete);
      });
    }
  }, [router.query.subscriptionScreen]);

  const handle100PercentCouponPayment = () => {
    handleSuccessfulCouponPayment(email, coupon?.code).then((response) => {
      if (response) {
        setPaymentStatus("success");
      }
    });
  };

  return (
    <>
      <HomeHeader title="Subscription" />
      <div>
        <div>
          <LandingPageNavArea showDesktopMenu />
        </div>

        <div className="w-full py-16 px-4">
          <div className="w-full flex place-content-center">
            <Trailer
              pageRoute={
                typeof subscriptionScreen === "string" ? subscriptionScreen : ""
              }
              id={
                subscriptionScreen === "account-information"
                  ? 1
                  : subscriptionScreen === "company-setup"
                  ? 2
                  : subscriptionScreen === "account-verification"
                  ? 3
                  : subscriptionScreen === "payment"
                  ? 4
                  : null
              }
              possibleRoutes={possibleRoutes}
              isStarterPack={
                selectedPackageName.toLowerCase() === "starter free"
              }
            />
          </div>
          <div>
            {subscriptionScreen === "account-information" ? (
              <div className="w-full flex place-content-center py-16">
                <div className="w-full laptop:w-2/5">
                  <AccountInformation />
                </div>
              </div>
            ) : subscriptionScreen === "company-setup" ? (
              <div className="w-full flex place-content-center py-16">
                <div className="w-full laptop:w-2/5">
                  <CompanyInformation />
                </div>
              </div>
            ) : subscriptionScreen === "account-verification" ? (
              <div className="w-full flex place-content-center py-16">
                <div className="w-full laptop:w-2/5">
                  <AccountVerification
                    userEmail={email}
                    isVerified={existingUser?.is_active || false}
                    userPassword={password}
                    companyName={localStorage.getItem("companyName") || ""}
                  />
                </div>
              </div>
            ) : subscriptionScreen === "payment" ? (
              <div className="w-full">
                {selectedPackageName.toLowerCase() === "starter free" ? (
                  <CreateAccountSuccessModal
                    closeModal={() => {
                      router.push({
                        pathname: "/admin-portal/onboarding/sign-in",
                      });
                    }}
                    variant={"create account"}
                    userEmail={email}
                    userPassword={password}
                    packageName={selectedPackageName}
                    cost={cost}
                    discount={coupon?.percentage_discount}
                    period={period}
                    // companyName={localStorage.getItem("companyName") || ""}
                  />
                ) : (
                  <div className="w-full flex place-content-center py-16">
                    <div className="w-3/4 phone:w-full space-y-12">
                      <div className="w-full text-center text-black800">
                        <div className="text-2xl laptop:text-4xl font-medium">
                          Confirm Your Plan Setup with Payment!
                        </div>
                        <div className="text-sm laptop:text-xl font-normal text-black600">
                          Pay to activate your account and start delivering
                          impactful learning experiences.
                        </div>
                      </div>

                      <div className="w-full">
                        {clientSecret === "" ? (
                          <Loading loadingState="" />
                        ) : (
                          <div />
                        )}
                        {clientSecret && (
                          <Elements stripe={stripePromise}>
                            <div className="w-full flex flex-col phone:flex-col-reverse  gap-y-12 laptop:gap-y-0  gap-x-0 laptop:gap-x-12 laptop:flex-row">
                              <div className="w-3/5 phone:w-full space-y-4">
                                <div>
                                  <CouponForm
                                    cost={cost}
                                    setDiscount={setCostAfterDiscount}
                                    setCoupon={setCoupon}
                                    handleSubmit={() => {}}
                                  />
                                </div>
                                <div>
                                  {coupon?.percentage_discount === 100 ? (
                                    <div>
                                      <NoPaymentRequired
                                        duration={coupon?.duration}
                                      />
                                      <div>
                                        <div className="space-y-4">
                                          <div className="w-full text-black600 mt-4">
                                            <div className="text-sm ">
                                              By clicking pay...
                                            </div>
                                          </div>

                                          <div className="text-sm flex gap-x-2">
                                            <div className="self-center">
                                              <CheckBox
                                                state="default"
                                                getCheckedElement={setTnc}
                                                checked={false}
                                              />
                                            </div>
                                            <div
                                              role="button"
                                              tabIndex={0}
                                              onKeyDown={() => {
                                                window.open("/terms", "_blank");
                                              }}
                                              onClick={() => {
                                                window.open("/terms", "_blank");
                                              }}
                                              className="self-center"
                                            >
                                              You have agreed to MyEdVault{" "}
                                              <span className="text-blue500 underline">
                                                TERMS AND CONDITIONS
                                              </span>
                                            </div>
                                          </div>
                                          {/*
                                        <div className="text-sm flex gap-x-2">
                                          <div className="self-center">
                                            <CheckBox
                                              state="default"
                                              getCheckedElement={setAutoRenew}
                                              checked={false}
                                            />
                                          </div>
                                          <div className="self-center">
                                            It means you agree to auto-renewal
                                            of your subscription
                                          </div>
                                        </div>
                                        */}

                                          <div className="w-full mt-6 flex phone:flex-col phone:flex-col-reverse phone:gap-y-4 gap-x-4 place-content-center ">
                                            <div className="w-full  ">
                                              <Button
                                                width="full"
                                                variant="secondaryBlue500"
                                                onClick={() => {}}
                                              >
                                                <div className="w-full text-center">
                                                  Back
                                                </div>
                                              </Button>
                                            </div>
                                            <div
                                              className={`w-full   ${
                                                tnc[1]
                                                  ? ""
                                                  : "pointer-events-none opacity-40"
                                              }`}
                                            >
                                              <Button
                                                onClick={
                                                  handle100PercentCouponPayment
                                                }
                                                width="full"
                                                variant="primaryBlue500"
                                              >
                                                <ButtonText>
                                                  Confirm Subscription
                                                </ButtonText>
                                              </Button>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <PaymentForm
                                      cost={coupon ? costAfterDiscount : cost}
                                      period={period}
                                      clientSecret={clientSecret}
                                      firstName=""
                                      surname=""
                                      email={email}
                                      getPaymentStatus={setPaymentStatus}
                                      handleClick={() => {}}
                                    />
                                  )}
                                </div>
                              </div>
                              <div className="w-2/5 phone:w-full">
                                <PaymentSummary
                                  handleClick={() => {}}
                                  planId={Number(selectedPackage)}
                                  name={selectedPackageName}
                                  cost={cost}
                                  period={period}
                                  coupon={coupon}
                                />
                              </div>
                            </div>
                          </Elements>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>

        <div>
          {paymentStatus === "success" ? (
            <CreateAccountSuccessModal
              closeModal={() => {
                router.push({ pathname: "/admin-portal/onboarding/sign-in" });
              }}
              variant={"create account"}
              userEmail={email}
              userPassword={password}
              packageName={selectedPackageName}
              cost={cost}
              discount={coupon?.percentage_discount}
              period={period}
              // companyName={localStorage.getItem("companyName") || ""}
            />
          ) : null}
        </div>

        <div>
          <AdminOnboardingBottomArea />
        </div>
      </div>
    </>
  );
}

export default SubscriptionScreen;
