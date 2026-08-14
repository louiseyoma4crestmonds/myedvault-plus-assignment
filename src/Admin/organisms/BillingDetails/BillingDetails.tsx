import { useState, useEffect } from "react";
import Router from "next/router";
import { useStripe } from "@stripe/react-stripe-js";
import { useSession } from "next-auth/react";
import Moment from "react-moment";
import {
  createPaymentIntent,
  replaceCard,
  retrieveUsersCards,
  triggerAutoPay,
} from "src/pages/api/pricing";
import Button from "@/admin/atoms/Button";
import Loading from "@/admin/atoms/Icons/loading";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import Warning from "@/admin/atoms/Icons/Warning";
import { BillingDetailsProps } from "./BillingDetails.types";
import DebitCard from "../DebitCard";

function BillingDetails(Props: BillingDetailsProps): JSX.Element {
  const {
    handleAddCard,
    handleClick,
    handlePaymentRetry,
    tenant,
    variant,
    selectedPackage,
    handleReplaceCard,
    paymentStatus,
  } = Props;
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const applicationUser =
    session?.user?.user?.token?.token?.userData?.data[0]?.user;

  const [cards, setCards] = useState<any>([]);

  const stripe = useStripe();
  const [isLoading, setIsLoading] = useState(false);
  const [autoRenew, setAutoRenew] = useState<any>([]);
  const [tnc, setTnc] = useState<any>([]);
  const [paymentMethod, setPaymentMethod] = useState();

  const [cardToReplace, setCardToReplace] = useState<any>();

  const handlePayment = async () => {
    if (!paymentMethod) return alert("Select a card first!");
    setIsLoading(true);

    createPaymentIntent(
      applicationUser.email,
      applicationUser.first_name,
      applicationUser.last_name,
      selectedPackage,
      true,
      paymentMethod
    ).then((response: any) => {
      if (response.data.clientSecrete.status === "succeeded") {
        setIsLoading(false);
        handleClick(true);
        if (paymentStatus) {
          paymentStatus("success");
        }
      }
    });
  };

  useEffect(() => {
    if (applicationUser?.stripe_id) {
      retrieveUsersCards(applicationUser.stripe_id).then((res: any) => {
        setCards(res?.data?.cards);
      });
    }
  }, [applicationUser?.stripe_id]);

  useEffect(() => {
    if (cardToReplace !== undefined) {
      replaceCard(cardToReplace, token ?? "");
      handleReplaceCard(cardToReplace);
      handleAddCard(true);
    }
  }, [cardToReplace]);

  return (
    <div className="bg-white rounded-lg laptop:p-6  text-sm ">
      {variant === "alpha" ? (
        <div className="space-y-6 p-6">
          <div>You Billing Details:</div>
          {cards?.length < 1 ? (
            <div>
              <div className="flex justify-between h-48 bg-[#FAFAFA] rounded-lg">
                <div className="w-full h-full flex place-content-center ">
                  <div className="self-center">
                    <Button
                      onClick={() => {
                        handleAddCard(true);
                      }}
                      variant="secondaryBlue500"
                    >
                      <div className="flex gap-x-2 text-blue500">
                        <div>+</div> <div>Add new card</div>
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="border rounded-lg p-2 laptop:p-4  space-y-6">
              {/* List add added cards */}
              <div className="space-y-6">
                {cards?.map((card: any) => (
                  <DebitCard
                    handleClick={() => {}}
                    handleReplaceCard={setCardToReplace}
                    card={card}
                    token={token ?? ""}
                    isPaymentChoice
                  />
                ))}
              </div>
              {/* Show Add new card button if card is less the 3 */}
              {cards?.length < 3 ? (
                <div className="self-center">
                  <Button
                    onClick={() => {
                      handleAddCard(true);
                    }}
                    variant="secondaryBlack500"
                  >
                    <div className="flex gap-x-2 text-black500">
                      <div>+</div> <div>Add new card</div>
                    </div>
                  </Button>
                </div>
              ) : null}
              {tenant?.autorenewal_status === "FAILED" ? (
                <div className="w-full bg-[#FFEAEE] border rounded-lg border-red500 p-4 ">
                  <div className="w-full flex flex-col laptop:flex-row justify-between">
                    <div className="w-full text-red500 self-center flex gap-x-2">
                      <div className="self-center">
                        <Warning color="red" width="24" height="24" />{" "}
                      </div>

                      <div className="self-center">Payment failed</div>
                    </div>
                    <div className="w-full  laptop:w-[60%] self-center flex flex-col laptop:flex-row gap-x-2 phone:space-y-2 laptop:space-y-0">
                      <div className="w-full laptop:w-[40%] ">
                        <Button
                          onClick={() => {
                            handlePaymentRetry(true);
                            paymentStatus("Retrying Payment...");
                            triggerAutoPay(applicationUser.email)
                              .then((response: any) => {
                                if (response?.data?.code === 200) {
                                  paymentStatus("success");
                                  handlePaymentRetry(true);
                                } else {
                                  handlePaymentRetry(true);
                                  paymentStatus("failed");
                                }
                                setTimeout(() => {
                                  Router.reload();
                                }, 1000);
                              })
                              .catch(() => {
                                handlePaymentRetry(true);
                                paymentStatus("failed");
                              });
                          }}
                          width="full"
                          variant="primaryRed500"
                        >
                          <ButtonText>Retry Payment</ButtonText>
                        </Button>
                      </div>
                      <div className="w-full laptop:w-[60%] ">
                        <Button
                          onClick={() => {
                            handleAddCard(true);
                          }}
                          width="full"
                          variant="secondaryBlack500"
                        >
                          <ButtonText>Update payment details</ButtonText>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          <div>
            <span className="text-black500">Your next payment is due on </span>
            <span className="font-bold">
              <Moment format="DD/MM/YYYY">{tenant?.expiration_date}</Moment>
            </span>
          </div>
          <hr />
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
                  Removing your card means your subscription will not
                  automatically renew once the billing cycle ends.
                </div>
              </div>
              <div className="flex gap-x-2">
                <div className="self-center">
                  <div className="w-1 h-1 rounded-full bg-black" />{" "}
                </div>
                <div>
                  A maximum of 3 cards can be added. To add a new one, please
                  remove an existing card.
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : variant === "beta" ? (
        <div className="px-3 py-6 space-y-6 border rounded-lg">
          <div className="flex justify-between">
            <div>Current Payment Method</div>
            <div>
              {cards?.length < 3 ? (
                <div className="self-center">
                  <Button
                    onClick={() => {
                      handleAddCard(true);
                    }}
                    variant="secondaryBlue500"
                  >
                    <div className="flex gap-x-2 text-blue500">
                      <div>+</div> <div>Add new card</div>
                    </div>
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="p-2 laptop:p-4  space-y-6">
            <div className="space-y-6">
              {cards?.map((card: any) => (
                <div
                  role="button"
                  tabIndex={0}
                  onKeyDown={() => {
                    setPaymentMethod(card.id);
                  }}
                  onClick={() => {
                    setPaymentMethod(card.id);
                  }}
                >
                  <DebitCard
                    handleClick={() => {}}
                    card={card}
                    token={token ?? ""}
                    variant={variant}
                    handleReplaceCard={setCardToReplace}
                    isPaymentChoice={card.id === paymentMethod}
                  />
                </div>
              ))}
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

            <div className="mt-16 flex gap-x-4 place-content-center ">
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
                  <Loading isOpen />
                ) : (
                  <button type="button" disabled={!stripe} className="w-full">
                    {isLoading ? (
                      <Loading isOpen />
                    ) : (
                      <Button
                        onClick={handlePayment}
                        width="full"
                        variant="primaryBlue500"
                      >
                        <div className="w-full text-center">Pay</div>
                      </Button>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      <div />
    </div>
  );
}

export default BillingDetails;
