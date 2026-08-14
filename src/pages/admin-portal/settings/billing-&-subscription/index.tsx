import { useEffect, useState } from "react";
import Script from "next/script";
import Router from "next/router";
import Moment from "react-moment";
import Image from "next/image";
import Navigation from "src/Admin/organisms/Navigation";
import { useSession } from "next-auth/react";
import { getTenantById } from "src/pages/api/user";
import { calcDaysLeft } from "src/services/utilities/formatTime";
import {
  cancelDowngrade,
  createPaymentIntent,
  createSetupIntent,
  downgrade,
  getBillingHistory,
  getPackageByPeriod,
  retrieveUsersCards,
} from "src/pages/api/pricing";
import Modal from "src/Candidate/molecules/Modal";
import loading from "public/images/loading.gif";
import UsersCurrentPlan from "@/admin/organisms/UsersCurrentPlan/UsersCurrentPlan";
import Table from "@/admin/organisms/Table";
import BillingDetails from "@/admin/organisms/BillingDetails";
import CloseButton from "@/admin/atoms/CloseButton";
import PricingPackage from "@/admin/organisms/Package";
import Backdrop from "@/sharedComponents/atoms/Backdrop";
import AdminPackageCard from "@/admin/organisms/AdminPackageCard";
import PaymentForm from "@/admin/organisms/PaymentForm";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentSummary from "@/admin/organisms/PlanSummary";
import Button from "@/admin/atoms/Button";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import SetupIntentForm from "@/admin/organisms/SetupIntentForm";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import InfoIcon from "@/admin/atoms/Icons/Info";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import Warning from "@/admin/atoms/Icons/Warning";
import CustomModal from "@/admin/atoms/CustomModal";
import { tawkLink } from "src/services/connection";
import CouponDetails from "@/admin/organisms/CouponDetails";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY !== undefined
    ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    : ""
);

function BillingAndSubscription(): JSX.Element {
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const [tenant, setTenant] = useState<any>();
  const [tenantAccount, setTenantAccount] = useState<any>();
  const [tenantId, setTenantId] = useState<Number>();
  const [daysLeftForDowngrade, setDaysLeftForDowngrade] = useState(0);
  const [activePackage, setActivePackage] = useState<any>();
  const [pricingPackage, setPricingPackage] = useState([]);
  const [billingHistory, setBillingHistory] = useState([]);
  const [showPackageDetails, setShowPackageDetails] = useState<boolean>(false);
  const [showChangePlan, setShowChangePlan] = useState<boolean>(false);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [showAddCardModal, setShowAddCardModal] = useState<boolean>(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [clientSetupIntentSecret, setClientSetupIntentSecret] =
    useState<string>("");
  //  const [paymentStatus, setPaymentStatus] = useState<string>();
  const [selectedPackageCost, setSelectedPackageCost] = useState<string>("");
  const [selectedPackagePeriod, setSelectedPackagePeriod] =
    useState<string>("");
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [selectedPackageName, setSelectedPackageName] = useState<string>("");
  const [selectedPackageSummary, setSelectedPackageSummary] =
    useState<string>("");
  const [selectedPackageUsers, setSelectedPackageUsers] = useState<string>("");
  const [cardToReplace, setCardToReplace] = useState<string>();
  const [tnc, setTnc] = useState<any>([]);
  const [paymentStatus, setPaymentStatus] = useState<string>("");
  const [showPamentStatusModal, setShowPaymentStatusModal] =
    useState<boolean>(false);
  const [showCardAdditionStatusModal, setShowCardAdditionStatusModal] =
    useState<boolean>(false);
  const [showConfirmDowngrade, setShowConfirmDowngrade] =
    useState<boolean>(false);
  const [showContinueDowngrade, setShowContinueDowngrade] =
    useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [showDowngradeStatusModal, setShowDowngradeStatusModal] =
    useState<boolean>(false);
  const [showCancelDowngradeModal, setShowCancelDowngradeModal] =
    useState(false);
  const [showCancelDowngradeStatusModal, setShowCancelDowngradeStatusModal] =
    useState<boolean>(false);
  const [showBillingHistory, setShowBillingHistory] = useState<boolean>(false);

  // Billing history for mobile
  const [billingHistoryDate, setBillingHistoryDate] = useState("");
  const [billingHistoryPlan, setBillingHistoryPlan] = useState("");
  const [billingHistoryCoupon, setBillingHistoryCoupon] = useState("");
  const [billingHistoryType, setBillingHistoryType] = useState("");
  const [billingHistoryAmount, setBillingHistoryAmount] = useState("");

  console.log(
    setBillingHistoryAmount,
    setBillingHistoryType,
    setBillingHistoryPlan,
    setBillingHistoryDate,
    setBillingHistoryCoupon
  );

  useEffect(() => {
    const localStorageSelectedPackage = localStorage.getItem("selectedPackage");
    const localStoragePackageCost = localStorage.getItem("selectedPackageCost");
    const localStoragePackagePeriod = localStorage.getItem(
      "selectedPackagePeriod"
    );
    const localStorageSelectedPackageName = localStorage.getItem(
      "selectedPackageName"
    );
    const localStorageSelectedPackageSummary = localStorage.getItem(
      "selectedPackageSummary"
    );
    const localStorageSelectedPackageUsers = localStorage.getItem(
      "selectedPackageUsers"
    );

    setSelectedPackageCost(localStoragePackageCost ?? "");
    setSelectedPackagePeriod(localStoragePackagePeriod ?? "");
    setSelectedPackage(localStorageSelectedPackage ?? "");
    setSelectedPackageName(localStorageSelectedPackageName ?? "");
    setSelectedPackageUsers(localStorageSelectedPackageUsers ?? "");
    setSelectedPackageSummary(localStorageSelectedPackageSummary ?? "");
  }, [showPaymentModal]);

  useEffect(() => {
    if (tenant !== undefined && (showPaymentModal || showAddCardModal)) {
      createPaymentIntent(
        tenant.email,
        tenant.first_name,
        tenant.last_name,
        Number(selectedPackage),
        false,
        "undefined"
      ).then((res) => {
        setClientSecret(res.data.clientSecrete);
      });
      createSetupIntent(tenant.email).then((res) => {
        setClientSetupIntentSecret(res.data.clientSecrete);
      });
    }
  }, [selectedPackage, showPaymentModal, showAddCardModal]);

  useEffect(() => {
    if (activePackage !== undefined) {
      getPackageByPeriod(activePackage.period).then((response: any) => {
        setPricingPackage(response.data.data[0]);
      });
    }
  }, [activePackage]);

  useEffect(() => {
    const daysLeft = calcDaysLeft(tenantAccount?.expiration_date);
    if (daysLeft !== null) {
      setDaysLeftForDowngrade(Math.floor(daysLeft));
    }
  }, [tenantAccount?.expiration_date]);

  useEffect(() => {
    if (showPaymentModal) {
      setShowChangePlan(false);
    }
    if (showPamentStatusModal) {
      setShowPaymentStatusModal(true);
      setShowPaymentModal(false);
    }
    if (showCardAdditionStatusModal) {
      setShowAddCardModal(false);
    }
    if (showAddCardModal) {
      setShowPaymentModal(false);
    }
    if (showFeedbackModal) {
      setShowAddCardModal(false);
    }
    if (paymentStatus === "failed") {
      setShowAddCardModal(false);
      setShowPaymentModal(false);
    }
  }, [
    showPaymentModal,
    showPamentStatusModal,
    showCardAdditionStatusModal,
    showAddCardModal,
    showFeedbackModal,
    paymentStatus,
  ]);

  useEffect(() => {
    if (session) {
      setTenantId(
        session.user.user.token.token.userData.data[0].user.tenant_id
      );
      setTenant(session.user.user.token.token.userData.data[0].user);
    }
  }, [session]);

  useEffect(() => {
    if (tenantId !== undefined) {
      getTenantById(tenantId).then((res: any) => {
        setActivePackage(res.data.data.active_package);
        setTenantAccount(res.data.data);
      });
    }
  }, [tenantId]);

  const subNavigationItems: any = ["billing-&-subscription"];
  const breadCrumbs: any = ["Settings", "Billing & Subscriptions"];

  const [cards, setCards] = useState<any>([]);

  useEffect(() => {
    if (tenant !== undefined) {
      retrieveUsersCards(tenant.stripe_id).then((res: any) => {
        setCards(res?.data?.cards);
      });
    }
  }, [tenant]);

  useEffect(() => {
    if (showPaymentModal && activePackage !== undefined) {
      if (
        activePackage.value >
        Number(localStorage.getItem("selectedPackageValue"))
      ) {
        setShowPaymentModal(false);
        setShowConfirmDowngrade(true);
      }
    }
  }, [showPaymentModal, activePackage]);

  const handleDowngrade = () => {
    setShowLoading(true);
    setShowContinueDowngrade(false);
    setShowConfirmDowngrade(false);
    if (token) {
      downgrade(token, { packageId: Number(selectedPackage) }).then(
        (response: any) => {
          setShowLoading(false);
          if (response.data.code === 200) {
            setShowDowngradeStatusModal(true);
          }
        }
      );
    }
  };

  const handleCancelDowngrade = () => {
    setShowLoading(true);
    setShowCancelDowngradeModal(false);
    if (token) {
      cancelDowngrade(token).then((response: any) => {
        setShowLoading(false);
        if (response.data.code === 200) {
          setShowCancelDowngradeStatusModal(true);
        }
      });
    }
  };

  useEffect(() => {
    if (showAddCardModal === false) {
      setCardToReplace(undefined);
    }
  }, [showAddCardModal]);

  useEffect(() => {
    getBillingHistory(tenantAccount?.id).then((response: any) => {
      setBillingHistory(response?.data?.data);
    });
  }, [tenantAccount]);

  return (
    <Navigation
      activeNavigationPaneItem={"settings"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="billing-&-subscription"
      breadCrumbs={breadCrumbs}
    >
      <div>
        <Script strategy="lazyOnload" src={tawkLink} />
        <div className="px-2 w-full h-screen bg-white200 mt-6 h-[calc(100vh-120px)]   phone:h-[calc(100vh-180px)]">
          <div className="space-y-6">
            <div className="px-2">
              <div className="font-bold text-2xl">Billing & Subscriptions</div>
              <div className="text-black600">
                Manage your billing details, subscription package, and payment
                preferences all in one place
              </div>
            </div>
            <div className="px-2 space-y-6 ">
              {showPackageDetails ||
              showChangePlan ||
              showPaymentModal ||
              showAddCardModal ||
              showPamentStatusModal ||
              showCardAdditionStatusModal ||
              showConfirmDowngrade ||
              showDowngradeStatusModal ||
              showCancelDowngradeModal ||
              showCancelDowngradeStatusModal ||
              paymentStatus === "failed" ||
              showFeedbackModal ? (
                <Backdrop />
              ) : (
                ""
              )}

              <UsersCurrentPlan
                id={activePackage !== undefined ? activePackage.id : 0}
                plan={activePackage !== undefined ? activePackage.name : ""}
                planDescription={
                  activePackage !== undefined ? activePackage.description : ""
                }
                tenant={tenantAccount}
                downgradeDaysLeft={daysLeftForDowngrade}
                handelCancelDowngrade={setShowCancelDowngradeModal}
                period={activePackage !== undefined ? activePackage.period : ""}
                cost={activePackage !== undefined ? activePackage.cost : ""}
                viewPlanDetails={setShowPackageDetails}
                changePlan={setShowChangePlan}
              />

              {tenantAccount?.active_coupon !== "NONE" ? (
                <CouponDetails tenant={tenantAccount} />
              ) : null}

              {activePackage?.name !== "Starter Free" ? (
                <Elements stripe={stripePromise}>
                  <BillingDetails
                    handleAddCard={setShowAddCardModal}
                    tenant={tenantAccount}
                    variant="alpha"
                    handleClick={setShowPaymentStatusModal}
                    handleReplaceCard={setCardToReplace}
                    handlePaymentRetry={setShowFeedbackModal}
                    paymentStatus={setPaymentStatus}
                  />
                </Elements>
              ) : null}

              {billingHistory?.length > 0 ? (
                <div>
                  <div className="visible phone:hidden">
                    <Table
                      id={1}
                      tableData={billingHistory}
                      tableHeadings={[
                        "Date & Time",
                        "Package Purchased",
                        "Coupon Applied",
                        "Type",
                        "Amount",
                        "Status",
                      ]}
                      tableTitle="Your billing history"
                      indexForMobile={[0, 1, 2, 3, 4, 5]}
                      customizedIndex={[5]}
                    />
                  </div>

                  <div className="visible laptop:hidden">
                    <Table
                      id={1}
                      tableData={billingHistory}
                      tableHeadings={[
                        "Date & Time",
                        "Package Purchased",
                        "Coupon Applied",
                        "Type",
                        "Amount",
                        "Status",
                      ]}
                      tableTitle="Your billing history"
                      indexForMobile={[1, 5]}
                      customizedIndex={[5]}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        {/* Modals */}

        {/* Show Plan Details */}
        {showPackageDetails ? (
          <>
            <div
              className="fixed inset-0 z-40"
              role="button"
              tabIndex={0}
              onKeyDown={() => setShowPackageDetails(false)}
              onClick={() => setShowPackageDetails(false)}
            />
            <div className="inset-50 z-50  w-full laptop:w-4/5 bg-white border rounded-lg    p-4 absolute    bottom-0  laptop:bottom-[20px]  laptop:top-[20px] laptop:left-[150px] laptop:right-[50px]  ">
              <div className="flex laptop:flex-row-reverse font-bold justify-between phone:border-b  py-2">
                <div className="visible laptop:hidden">
                  Selected Package Details
                </div>
                <div>
                  <CloseButton
                    componentControled="selectedPlanDetails"
                    onclick={() => {
                      setShowPackageDetails(false);
                    }}
                  />
                </div>
              </div>
              <div className="w-full text-center text-4xl font-medium visible phone:hidden">
                Selected Package Details
              </div>
              <div className="h-full  py-4  ">
                <div className="h-[400px] overflow-y-scroll no-scrollbar laptop:hidden">
                  <PricingPackage
                    name={activePackage !== undefined ? activePackage.name : ""}
                    variant="potrait"
                    id={activePackage !== undefined ? activePackage.id : 0}
                    cost={activePackage !== undefined ? activePackage.cost : 0}
                    numberOfUsers={
                      activePackage !== undefined
                        ? activePackage.number_of_users
                        : 0
                    }
                    summary={
                      activePackage !== undefined ? activePackage.summary : ""
                    }
                    period={
                      activePackage !== undefined ? activePackage.period : ""
                    }
                    showButton={false}
                  />
                </div>
                {/** web view */}
                <div className="h-[400px] overflow-y-scroll no-scrollbar mb-8 visible phone:hidden">
                  <PricingPackage
                    name={activePackage !== undefined ? activePackage.name : ""}
                    variant="landscape"
                    id={activePackage !== undefined ? activePackage.id : 0}
                    cost={activePackage !== undefined ? activePackage.cost : 0}
                    numberOfUsers={
                      activePackage !== undefined
                        ? activePackage.number_of_users
                        : 0
                    }
                    summary={
                      activePackage !== undefined ? activePackage.summary : ""
                    }
                    period={
                      activePackage !== undefined ? activePackage.period : ""
                    }
                    showButton={false}
                  />
                </div>
              </div>
            </div>
          </>
        ) : null}

        {/* End Show Plan Details */}

        {/* Change Plan */}

        {showChangePlan ? (
          <>
            <div
              className="fixed inset-0 z-40"
              role="button"
              tabIndex={0}
              onKeyDown={() => setShowChangePlan(false)}
              onClick={() => setShowChangePlan(false)}
            />
            <div className="inset-50 z-50  w-full laptop:w-4/5 bg-white border rounded-lg    p-4 absolute    bottom-0  laptop:bottom-[20px] top-[90px] laptop:top-[20px] laptop:left-[150px] laptop:right-[50px] overflow-y-scroll ">
              <div className="flex laptop:flex-row-reverse font-bold justify-between phone:border-b  py-2">
                <div className="visible laptop:hidden">
                  Choose a Different Package
                </div>
                <div>
                  <CloseButton
                    onclick={() => {
                      setShowChangePlan(false);
                    }}
                  />
                </div>
              </div>
              <div className="w-full pb-4 text-center text-4xl font-medium border-b visible phone:hidden">
                Choose a Different Package
              </div>
              <div className="h-full phone:h-[480px]  py-4 overflow-y-scroll no-scrollbar">
                <div className="w-full flex place-content-center text-black600 text-center">
                  <div className="w-2/4 phone:w-full text-center">
                    Perfect package that aligns with your budget and goals,
                    designed to maximize value and scalability for your
                    organization.
                  </div>
                </div>
                <div className="h-full w-full pt-20 phone:w-full phone:pt-12 space-y-0 phone:space-y-8 flex flex-row phone:flex-col gap-x-8 phone:gap-x-0 plasma:justify-between">
                  {/* <ChoosePlan period={period} /> */}
                  {pricingPackage.map((pkg: any) => (
                    <div className="w-full">
                      <AdminPackageCard
                        name={pkg.name}
                        id={pkg.id}
                        cost={pkg.cost}
                        value={pkg.value}
                        numberOfUsers={pkg.number_of_users}
                        summary={pkg.summary}
                        period={pkg.period}
                        variant="potrait"
                        setPayForPlan={setShowPaymentModal}
                        isActivePlan={activePackage.id === pkg.id}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : null}

        {/* End Change Plan. */}

        {/* Show Payment Modal */}

        {showPaymentModal ? (
          <>
            <div
              className="fixed inset-0 z-40"
              role="button"
              tabIndex={0}
              onKeyDown={() => setShowPaymentModal(false)}
              onClick={() => setShowPaymentModal(false)}
            />
            <div className="inset-50 z-50 w-full laptop:w-[70%] bg-white border rounded-lg p-4 absolute bottom-0 laptop:bottom-[20px] top-1/4 laptop:top-[20px] laptop:left-[200px] laptop:right-[50px]">
              <div className="flex font-bold justify-between border-b py-2">
                <div className="">Make Payment</div>
                <div>
                  <CloseButton
                    onclick={() => {
                      setShowPaymentModal(false);
                    }}
                  />
                </div>
              </div>

              <div className="py-4 overflow-y-scroll no-scrollbar max-h-[calc(100vh-120px)]">
                {clientSecret === "" ? <LoadingState /> : <div />}
                {clientSecret && (
                  <Elements stripe={stripePromise}>
                    <div className="flex gap-x-6 phone:gap-x-0 phone:flex-col phone:flex-col-reverse phone:gap-y-6 laptop:gap-y-0">
                      <div className="flex-1 min-w-0">
                        {cards?.length < 1 ? (
                          <PaymentForm
                            period={selectedPackagePeriod}
                            cost={selectedPackageCost}
                            clientSecret={clientSecret}
                            email={tenant.email}
                            firstName={tenant.first_name}
                            surname={tenant.last_name}
                            getPaymentStatus={() => {}}
                            handleClick={setShowPaymentStatusModal}
                          />
                        ) : (
                          <BillingDetails
                            variant="beta"
                            tenant={tenant}
                            selectedPackage={selectedPackage}
                            handleAddCard={setShowAddCardModal}
                            handleClick={setShowPaymentStatusModal}
                            handleReplaceCard={() => {
                              /* card replacement does not work on beta variant. so this stays empty */
                            }}
                            paymentStatus={() => {}}
                            handlePaymentRetry={() => {}}
                          />
                        )}
                      </div>
                      <div className="w-64 phone:w-full shrink-0">
                        <PaymentSummary
                          handleClick={() => {}}
                          planId={Number(selectedPackage)}
                          name={selectedPackageName}
                          cost={selectedPackageCost}
                          period={selectedPackagePeriod}
                        />
                      </div>
                    </div>
                  </Elements>
                )}
              </div>
            </div>
          </>
        ) : null}

        {/* End Show Payment Modal */}

        {/* Payment Success Modal */}

        {showPamentStatusModal ? (
          <div className="w-full phone:w-11/12 absolute top-[40px] left-[15px] ">
            <div className="inset-50 z-50 space-y-6 w-full laptop:w-3/5 bg-white border rounded-lg h-[650px]  laptop:h-[550px] overflow-y-scroll no-scrollbar  p-4 absolute top-[100px] laptop:top-[50px] laptop:bottom-[150px] laptop:left-[300px] laptop:right-[50px] ">
              <div className="flex font-bold justify-between border-b  py-2">
                <div className="text-white">.</div>
                <div>
                  <CloseButton
                    onclick={() => {
                      setShowPaymentModal(false);
                      setShowPaymentStatusModal(false);
                    }}
                  />
                </div>
              </div>
              <div className="w-full flex place-content-center text-center">
                <div className="w-3/4 phone:w-full space-y-8 self-center">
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
                    Your payment of £{selectedPackageCost} has been processed.
                    You have switched to the {selectedPackageName}! Enjoy new
                    features of a {selectedPackageName}.
                  </div>

                  <div className="w-full border border-2 border-dashed" />

                  <div className="space-y-12">
                    <div className="text-left space-y-4 text-base text-[#919191]">
                      <div className="text-lg text-black600">
                        Package Details
                      </div>
                      <div className="flex justify-between">
                        <div>Payment for:</div>
                        <div className="font-bold text-lg text-blue500">
                          {selectedPackageName} - {selectedPackagePeriod}
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <div>Monthly Auto Renewal</div>
                        <div className="font-bold text-lg text-blue500">
                          Yes
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="primaryBlue500"
                      width="large"
                      onClick={() => {
                        Router.reload();
                      }}
                    >
                      <ButtonText>Done</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* End Payment Success Modal */}

        {/* Add card */}

        {showAddCardModal ? (
          <>
            <div
              className="fixed inset-0 z-40"
              role="button"
              tabIndex={0}
              onKeyDown={() => setShowAddCardModal(false)}
              onClick={() => setShowAddCardModal(false)}
            />
            <div className="w-full">
              <div className="inset-50 z-50 space-y-6  w-full laptop:w-6/12 bg-white border rounded-lg h-[500px]  laptop:h-[550px]   py-4 absolute bottom-0  laptop:top-[50px] laptop:bottom-[150px] laptop:left-[350px] laptop:right-[50px] ">
                <div className="flex font-bold justify-between border-b px-4 laptop:px-10  py-2">
                  <div className="">
                    {" "}
                    {cardToReplace === undefined
                      ? "Add New Card"
                      : "Replace Card"}
                  </div>
                  <div>
                    <CloseButton
                      onclick={() => {
                        Router.reload();
                      }}
                    />
                  </div>
                </div>

                <div className="px-4 laptop:px-10 overflow-y-scroll no-scrollbar">
                  {clientSetupIntentSecret === "" ? <LoadingState /> : <div />}
                  {clientSetupIntentSecret && (
                    <Elements stripe={stripePromise}>
                      <div className="w-full">
                        <div>
                          <SetupIntentForm
                            email=""
                            clientSecret={clientSetupIntentSecret}
                            handleClick={setShowCardAdditionStatusModal}
                            getPaymentStatus={() => {}}
                            handleCloseModal={setShowAddCardModal}
                          />
                        </div>
                      </div>
                    </Elements>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : null}

        {/* End Add Card */}

        {/* Card Addition Success Modal */}

        {showCardAdditionStatusModal ? (
          <div className="inset-50 z-50 space-y-6  w-11/12 laptop:w-3/5 bg-white border rounded-lg h-[550px]  laptop:h-[550px] overflow-y-scroll no-scrollbar  p-4 absolute top-[60px] left-[15px] laptop:top-[50px] laptop:bottom-[150px] laptop:left-[300px] laptop:right-[50px] ">
            <div className="flex font-bold justify-between border-b  py-2">
              <div className="text-white">.</div>
              <div>
                <CloseButton
                  onclick={() => {
                    setShowPaymentModal(false);
                    setShowPaymentStatusModal(false);
                  }}
                />
              </div>
            </div>
            <div className="w-full flex place-content-center text-center">
              <div className="w-3/4 phone:w-full space-y-8 self-center">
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
                  Card Added Successfully
                </div>
                <div>
                  Your new payment method has been securely saved. Future
                  subscription charges will be billed to this card.
                </div>

                <div className="w-full border border-2 border-dashed" />

                <div className="space-y-12">
                  <Button
                    variant="primaryBlue500"
                    width="large"
                    onClick={() => {
                      Router.reload();
                      // setShowCardAdditionStatusModal(false);
                      // setShowAddCardModal(false);
                    }}
                  >
                    <ButtonText>Done</ButtonText>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* End of card addition success modal */}

        {/* Downgrade confirmation modal */}

        {showConfirmDowngrade ? (
          <div className="inset-50 z-50 h-full   w-full laptop:w-4/5 bg-white border rounded-lg    p-4 absolute left-[0px] bottom-0   laptop:bottom-[20px] top-[100px] laptop:top-[20px] laptop:left-[150px] laptop:right-[50px]  ">
            <div className="flex font-bold justify-between border-b py-2 ">
              <div className="visible ">
                Confirm Downgrade to {selectedPackageName}
              </div>
              <div>
                <CloseButton
                  onclick={() => {
                    setShowConfirmDowngrade(false);
                  }}
                />
              </div>
            </div>
            {showContinueDowngrade ? (
              <div className="space-y-6 py-8 h-[480px] overflow-y-scroll no-scrollbar">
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
                      What does this mean for your account?
                    </div>
                  </div>
                  <div className="space-y-3 font-medium">
                    <div className="flex gap-x-2">
                      <div className="self-center">
                        <div className="w-1 h-1 rounded-full bg-black" />{" "}
                      </div>
                      <div>
                        Any courses, users, videos, or events exceeding the{" "}
                        {selectedPackageName} limits will be deactivated.
                      </div>
                    </div>
                    <div className="flex gap-x-2">
                      <div className="self-center">
                        <div className="w-1 h-1 rounded-full bg-black" />{" "}
                      </div>
                      <div>
                        Do not worry, deactivated data is securely stored and
                        can be reactivated if you upgrade later.
                      </div>
                    </div>
                    <div className="flex gap-x-2">
                      <div className="self-center">
                        <div className="w-1 h-1 rounded-full bg-black" />{" "}
                      </div>
                      <div>
                        You can cancel your downgrade anytime before your
                        current active subscription ends.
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
                </div>
                <div className="flex gap-x-1">
                  <div className="self-center">
                    <InfoIcon />
                  </div>
                  <div className="self-center">
                    Your {activePackage.name} will remain active until end of
                    billing date, after which your account will automatically
                    switch to
                    {selectedPackageName}
                  </div>
                </div>
                <div>
                  <div className="space-y-12">
                    <div className="w-full text-black600 mt-4">
                      <div className="text-sm ">By confirming downgrade...</div>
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

                    <div className="mt-16 flex gap-x-4 place-content-center phone:flex-col phone:gap-y-2 phone:gap-x-0 phone:space-y-4">
                      <div className="w-full  laptop:w-3/12 desktop:w-3/12">
                        <Button
                          width="full"
                          variant="secondaryBlue500"
                          onClick={() => {
                            Router.reload();
                          }}
                        >
                          <div className="w-full text-center">Cancel</div>
                        </Button>
                      </div>
                      <div
                        className={`w-full  laptop:w-3/12 desktop:w-3/12 ${
                          tnc[1] ? "" : "pointer-events-none opacity-40"
                        }`}
                      >
                        <Button
                          width="full"
                          variant="primaryBlue500"
                          onClick={handleDowngrade}
                        >
                          <div className="w-full text-center">
                            Confirm Downgrade
                          </div>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[480px] laptop:h-[500px]  py-4 overflow-y-scroll no-scrollbar">
                <div className="w-full text-black600 ">
                  <div className="w-3/4 phone:w-full ">
                    You are about to move from the {activePackage.name} to the{" "}
                    {selectedPackageName}. This means you will lose access to{" "}
                    {activePackage.name} features as shown in the comparison
                    below:
                  </div>
                </div>
                <div className="h-full  w-full pt-20 phone:w-full phone:pt-12 space-y-0 phone:space-y-8 flex flex-col gap-x-8 phone:gap-x-0 plasma:justify-between">
                  <div className="flex phone:flex-col laptop:gap-x-8 laptop:place-content-center">
                    <div className="w-full laptop:w-1/2 space-y-4 ">
                      <div className="text-green500 font-medium text-xl">
                        Before Downgrade
                      </div>
                      <AdminPackageCard
                        name={activePackage.name}
                        id={activePackage.id}
                        cost={activePackage.cost}
                        numberOfUsers={activePackage.number_of_users}
                        summary={activePackage.summary}
                        period={activePackage.period}
                        variant="potrait"
                        setPayForPlan={setShowPaymentModal}
                        showButton={false}
                        isActivePlan
                      />
                    </div>
                    <div className="w-full laptop:w-1/2 space-y-4 ">
                      <div className="text-red500 font-medium text-xl">
                        After Downgrade
                      </div>
                      <AdminPackageCard
                        name={selectedPackageName}
                        id={Number(selectedPackage)}
                        cost={Number(selectedPackageCost)}
                        numberOfUsers={Number(selectedPackageUsers)}
                        summary={selectedPackageSummary}
                        period={selectedPackagePeriod}
                        variant="potrait"
                        setPayForPlan={setShowPaymentModal}
                        showButton={false}
                        isActivePlan={false}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex gap-x-1">
                      <div className="self-center">
                        <InfoIcon />
                      </div>
                      <div className="self-center">
                        Your {activePackage.name} will remain active until{" "}
                        {tenant.expiration_date}, after which your account will
                        automatically switch to {selectedPackageName}.
                      </div>
                    </div>
                    <div className="flex gap-x-2 place-content-center">
                      <div>
                        <Button
                          variant="secondaryBlue500"
                          onClick={() => {
                            setShowConfirmDowngrade(false);
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                      <div>
                        <Button
                          variant="primaryBlue500"
                          onClick={() => {
                            setShowContinueDowngrade(true);
                          }}
                        >
                          Continue to Downgrade
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* End Downgrade Confirmation modal. */}

        {/* Start Downgrade Success Modal */}

        {showDowngradeStatusModal ? (
          <div className="w-full">
            <div className="inset-50 z-50 space-y-6 w-11/12 laptop:w-3/5 bg-white border rounded-lg   p-4 absolute top-[20px] laptop:top-[50px] laptop:bottom-[150px] left-[15px] laptop:left-[300px] laptop:right-[50px] ">
              <div className="flex font-bold justify-between border-b  py-2">
                <div className="text-white">.</div>
                <div>
                  <CloseButton
                    onclick={() => {
                      setShowDowngradeStatusModal(false);
                    }}
                  />
                </div>
              </div>
              <div className="w-full flex place-content-center text-center h-[650px]  laptop:h-[550px] overflow-y-scroll no-scrollbar">
                <div className="w-3/4 phone:w-full space-y-8 self-center">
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
                    Package Downgrade Confirmed
                  </div>
                  <div>
                    You have successfully changed to the {selectedPackageName}.
                    Your billing has been stopped, and you will retain access to{" "}
                    {activePackage.name} until{" "}
                    <span>
                      <Moment format="DD/MM/YYYY">
                        {tenantAccount.expiration_date}
                      </Moment>
                    </span>
                    .
                  </div>

                  <div className="w-full border border-2 border-dashed" />

                  <div className="space-y-12">
                    <div className="text-left space-y-4 text-base text-[#919191]">
                      <div className="text-lg text-black600">
                        Package Details
                      </div>
                      <div className="flex justify-between">
                        <div>New Package:</div>
                        <div className="font-bold text-lg text-blue500">
                          {selectedPackageName}
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <div>Days left before downgrade</div>
                        <div className="font-bold text-lg text-blue500">
                          {daysLeftForDowngrade} days
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="primaryBlue500"
                      width="large"
                      onClick={() => {
                        Router.reload();
                      }}
                    >
                      <ButtonText>Done</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* End Downgrade Success Modal */}

        {/* Start cancel Downgrade Success Modal */}

        {showCancelDowngradeStatusModal ? (
          <div className="w-full">
            <div className="inset-50 z-50 space-y-6 w-11/12 laptop:w-3/5 bg-white border rounded-lg   p-4 absolute top-[20px] laptop:top-[50px] laptop:bottom-[150px] left-[15px] laptop:left-[300px] laptop:right-[50px] ">
              <div className="flex font-bold justify-between border-b  py-2">
                <div className="text-white">.</div>
                <div>
                  <CloseButton
                    onclick={() => {
                      setShowCancelDowngradeStatusModal(false);
                    }}
                  />
                </div>
              </div>
              <div className="w-full flex place-content-center text-center h-[650px]  laptop:h-[550px] overflow-y-scroll no-scrollbar">
                <div className="w-3/4 phone:w-full space-y-8 self-center">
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
                    Downgrade Canceled Successfully
                  </div>
                  <div>
                    Your downgrade request has been cancelled. You will remain
                    on the {activePackage.name} and continue enjoying all its
                    features. .
                  </div>

                  <div className="w-full border border-2 border-dashed" />

                  <div className="space-y-12">
                    <div className="text-left space-y-4 text-base text-[#919191]">
                      <div className="text-lg text-black600">
                        Package Details
                      </div>
                      <div className="flex justify-between">
                        <div>Active Package:</div>
                        <div className="font-bold text-lg text-blue500">
                          {activePackage.name}
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <div>Next Billing Date</div>
                        <div className="font-bold text-lg text-blue500">
                          <Moment format="DD/MM/YYYY">
                            {tenantAccount.expiration_date}
                          </Moment>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="primaryBlue500"
                      width="large"
                      onClick={() => {
                        Router.reload();
                      }}
                    >
                      <ButtonText>Done</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* End cancel Downgrade Success Modal */}

        {showLoading ? (
          <div>
            <Modal
              isOpen={showLoading}
              onClose={() => {
                setShowLoading(false);
              }}
            >
              <LoadingState />
              <div className="w-full px-8 text-center">Please wait...</div>
            </Modal>
          </div>
        ) : null}

        {/* Start cancel downgrade modal */}

        {showCancelDowngradeModal ? (
          <div className="w-full">
            <div className="inset-50 z-50 space-y-6 w-11/12 laptop:w-3/5 bg-white border rounded-lg h-[600px]  laptop:h-[550px] overflow-y-scroll no-scrollbar  p-4 absolute top-[30px] laptop:top-[50px] laptop:bottom-[150px] left-[15px] laptop:left-[300px] laptop:right-[50px] ">
              <div className="flex font-bold justify-between py-2">
                <div className="text-white">.</div>
                <div>
                  <CloseButton
                    onclick={() => {
                      Router.reload();
                    }}
                  />
                </div>
              </div>
              <div className="w-full flex place-content-center text-center">
                <div className="w-3/4 phone:w-full space-y-8 self-center">
                  <div className="flex place-content-center">
                    <Warning color="red" width="96" height="96" />
                  </div>
                  <div className="font-bold text-3xl">Cancel Downgrade?</div>
                  <div className="text-black500">
                    You are about to cancel your downgrade request. This means
                    you will remain on your current package with full access to
                    its features until the end of your billing cycle. Would you
                    like to continue?
                  </div>

                  <div className="flex gap-x-2 place-content-center phone:flex-col phone:gap-x-0 phone:gap-y-4">
                    <div>
                      <Button
                        onClick={() => {
                          Router.reload();
                        }}
                        variant="secondaryBlack500"
                        width="full"
                      >
                        <ButtonText>No, Leave Downgrade</ButtonText>
                      </Button>
                    </div>
                    <div>
                      <Button
                        onClick={handleCancelDowngrade}
                        variant="primaryBlue500"
                        width="full"
                      >
                        <ButtonText>Yes, Cancel Downgrade</ButtonText>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {/* End Cancel Downgrade Modal */}

        <div className="visible laptop:hidden">
          {showBillingHistory ? (
            <CustomModal>
              <div>
                <div className="flex justify-between border-b py-2">
                  <div>{billingHistoryPlan}</div>
                  <div>
                    <CloseButton
                      onclick={() => {
                        setShowBillingHistory(false);
                      }}
                    />
                  </div>
                </div>
                <div className="text-black500 space-y-4 py-2">
                  <div>
                    Date & Time:{" "}
                    <span className="text-black">{billingHistoryDate}</span>
                  </div>
                  <div>
                    Coupon:{" "}
                    <span className="text-black">{billingHistoryCoupon}</span>
                  </div>
                  <div>
                    Type:{" "}
                    <span className="text-black">{billingHistoryType}</span>
                  </div>
                  <div>
                    Amount:{" "}
                    <span className="text-black">
                      {"£"}
                      {billingHistoryAmount}
                    </span>
                  </div>
                </div>
              </div>
            </CustomModal>
          ) : null}
        </div>

        {/* Feedback Modal */}

        {showFeedbackModal ? (
          <div className="w-full h-[50%] phone:w-[92%] absolute top-[40px] left-[15px] ">
            <div className="inset-50 z-50 space-y-6 w-full laptop:w-[30%] bg-white border rounded-lg h-full  laptop:h-[300px] overflow-y-scroll no-scrollbar  p-4 absolute top-[100px] laptop:top-[90px]  laptop:left-[40%]  ">
              <div className="flex font-bold justify-between border-b  py-2">
                <div className="text-white">.</div>
                <div>
                  <CloseButton
                    onclick={() => {
                      setShowFeedbackModal(false);
                    }}
                  />
                </div>
              </div>
              <div className="w-full flex place-content-center text-center">
                {/* Retrying Payment */}
                {paymentStatus === "Retrying Payment..." ? (
                  <div>
                    <div>
                      <Image src={loading} width={106} height={106} />
                    </div>
                    <div>Retrying Payment...</div>
                  </div>
                ) : null}
                {/* End Retrying Payment */}

                {/* Payment Failed */}

                {paymentStatus === "failed" ? (
                  <div className="w-full flex flex-col place-content-center gap-y-2">
                    <div className="self-center">
                      <Warning color="red" width="80" height="75" />
                    </div>
                    <div className="font-bold self-center">Payment Failed</div>
                    <div className="self-center text-sm text-center">
                      Need help?{" "}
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
                        Contact Support
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* End Payment Failed */}

                {/* Payment Success */}
                {paymentStatus === "success" ? (
                  <div>
                    <div>
                      <Image
                        src="/images/tick-square.svg"
                        width={96}
                        height={96}
                      />
                    </div>
                    <div className="font-bold">Payment Successful</div>
                  </div>
                ) : null}
                {/* End Payment success */}
              </div>
            </div>
          </div>
        ) : null}

        {/* End Feedback Modal */}

        {/** End Modals */}
      </div>
    </Navigation>
  );
}

export default BillingAndSubscription;
