import { useState } from "react";
import Router from "next/router";
import { makeDefaultCard, removeCard } from "src/pages/api/pricing";
import Modal from "src/Candidate/molecules/Modal";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Button from "@/admin/atoms/Button";
import CardTypeIcon from "@/admin/atoms/Icons/CardTypeIcon";
import DotsIcon from "@/admin/atoms/Icons/dots";
import CustomModal from "@/admin/atoms/CustomModal";
import Backdrop from "@/sharedComponents/atoms/Backdrop";
import { DebitCardProps } from "./DebitCard.types";

function DebitCard(props: DebitCardProps): JSX.Element {
  const [showRemoveCardModal, setShowRemoveCardModal] =
    useState<boolean>(false);
  const [showCardRemovalStatusModal, setShowCardRemovalStatusModal] =
    useState<boolean>(false);
  const [showDefaultCardRemovalModal, setShowDefaultCardRemovalModal] =
    useState<boolean>(false);
  const [showDefaultCardSetModal, setShowDefaultCardSetModal] =
    useState<boolean>(false);

  const {
    card,
    token,
    variant = "alpha",
    isPaymentChoice,
    handleReplaceCard,
  } = props;
  const [showDotMenu, setShowDotMenu] = useState<boolean>(false);

  return (
    <div className="space-y-4">
      {showDefaultCardSetModal || showDefaultCardRemovalModal ? (
        <Backdrop />
      ) : (
        ""
      )}
      {variant === "alpha" ? (
        <div
          className={`w-full bg-[#FAFAFA] px-4 py-4 rounded ${
            card.is_default ? "border border-[#4856DD]" : ""
          }`}
        >
          <div className="w-full flex justify-between">
            <div className="w-[70%] flex gap-x-2">
              <div className="w-[10%] phone:w-[30%] self-center">
                <CardTypeIcon type={card.brand} />
              </div>
              <div className="w-[90%] phone:w-[70%] self-center">
                <div className="space-y-3">
                  <div className="capitalize font-bold">{card.brand}</div>
                  <div className="text-black500 flex gap-x-4">
                    <div>****</div>
                    <div>****</div>
                    <div>****</div>
                    <div>****</div>
                    <div>{card.last4}</div>
                  </div>
                  <div className="w-full self-center">
                    <div className="self-center text-black500">
                      <span>Expiry: </span>
                      <span
                        className={
                          card.is_default === true ? "text-blue500" : ""
                        }
                      >
                        {" "}
                        {card.exp_month}/{card.exp_year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[30%] flex flex-row-reverse">
              <div className="h-full flex flex-col-reverse gap-x-1">
                <div className="flex gap-x-2 phone:flex-col phone:hidden">
                  <div className="self-center relative">
                    <div
                      role="button"
                      tabIndex={0}
                      onKeyDown={() => {
                        setShowDotMenu(!showDotMenu);
                        // setDotMenuToShow(card.id);
                      }}
                      onClick={() => {
                        setShowDotMenu(!showDotMenu);
                        // setDotMenuToShow(card.id);
                      }}
                    >
                      <DotsIcon />
                    </div>
                    <div>
                      {showDotMenu ? (
                        <div className=" absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-md z-50">
                          {card.is_default === false ? (
                            <div
                              role="button"
                              tabIndex={0}
                              onKeyDown={() => {
                                makeDefaultCard(token ?? "", {
                                  cardId: card.id,
                                }).then(Router.reload);
                              }}
                              onClick={() => {
                                makeDefaultCard(token ?? "", {
                                  cardId: card.id,
                                }).then(Router.reload);
                              }}
                              className="p-3 hover:bg-gray-50 cursor-pointer laptop:hidden"
                            >
                              Set as Default
                            </div>
                          ) : null}

                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              handleReplaceCard(card.id);
                              setShowDotMenu(false);
                            }}
                            onKeyDown={() => {
                              handleReplaceCard(card.id);
                              setShowDotMenu(false);
                            }}
                            className="p-3 hover:bg-gray-50 cursor-pointer"
                          >
                            Replace Card
                          </div>
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              if (card.is_default) {
                                // setShowDefaultCardRemovalModal(true);
                                // setShowDotMenu(false);
                                setShowRemoveCardModal(true);
                                setShowDotMenu(false);
                              } else {
                                setShowRemoveCardModal(true);
                                setShowDotMenu(false);
                                // setCardToProcess(card.id);}
                              }
                            }}
                            onKeyDown={() => {
                              if (card.is_default) {
                                // setShowDefaultCardRemovalModal(true);
                                // setShowDotMenu(false);
                                setShowRemoveCardModal(true);
                                setShowDotMenu(false);
                              } else {
                                setShowRemoveCardModal(true);
                                setShowDotMenu(false);
                                // setCardToProcess(card.id);}
                              }
                            }}
                            className="p-3 text-red500 hover:bg-gray-50 cursor-pointer"
                          >
                            Remove Card
                          </div>
                          <hr />
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="w-full self-center">
                    <div className="w-full self-center">
                      <div className="w-full self-center">
                        {card.is_default ? (
                          <div className="w-full p-1 rounded bg-[#EDEEFC] text-blue500">
                            Default Card
                          </div>
                        ) : (
                          <Button
                            onClick={() => {
                              makeDefaultCard(token ?? "", {
                                cardId: card.id,
                              }).then(() => {
                                setShowDefaultCardSetModal(true);
                              });
                            }}
                            variant="secondaryBlue500"
                          >
                            <span className="text-sm">Set as default card</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full flex flex-row-reverse laptop:hidden">
            <div>
              <div className="self-center relative">
                <div className="w-full flex flex-row-reverse">
                  <div
                    role="button"
                    tabIndex={0}
                    onKeyDown={() => {
                      setShowDotMenu(!showDotMenu);
                      // setDotMenuToShow(card.id);
                    }}
                    onClick={() => {
                      setShowDotMenu(!showDotMenu);
                      // setDotMenuToShow(card.id);
                    }}
                  >
                    <DotsIcon />
                  </div>
                </div>

                <div>
                  {showDotMenu ? (
                    <div className=" absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-md z-50">
                      {card.is_default === false ? (
                        <div
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {
                            makeDefaultCard(token ?? "", {
                              cardId: card.id,
                            }).then(() => {
                              setShowDefaultCardSetModal(true);
                            });
                          }}
                          onClick={() => {
                            makeDefaultCard(token ?? "", {
                              cardId: card.id,
                            }).then(() => {
                              setShowDefaultCardSetModal(true);
                            });
                          }}
                          className="p-3 hover:bg-gray-50 cursor-pointer laptop:hidden"
                        >
                          Set as Default
                        </div>
                      ) : null}

                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          handleReplaceCard(card.id);
                          setShowDotMenu(false);
                        }}
                        onKeyDown={() => {
                          handleReplaceCard(card.id);
                          setShowDotMenu(false);
                        }}
                        className="p-3 hover:bg-gray-50 cursor-pointer"
                      >
                        Replace Card
                      </div>
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          if (card.is_default) {
                            setShowRemoveCardModal(true);
                            setShowDotMenu(false);
                          } else {
                            setShowRemoveCardModal(true);
                            setShowDotMenu(false);
                            // setCardToProcess(card.id);}
                          }
                        }}
                        onKeyDown={() => {
                          if (card.is_default) {
                            // setShowDefaultCardRemovalModal(true);
                            // setShowDotMenu(false);
                            setShowRemoveCardModal(true);
                            setShowDotMenu(false);
                          } else {
                            setShowRemoveCardModal(true);
                            setShowDotMenu(false);
                            // setCardToProcess(card.id);}
                          }
                        }}
                        className="p-3 text-red500 hover:bg-gray-50 cursor-pointer"
                      >
                        Remove Card
                      </div>
                      <hr />
                    </div>
                  ) : null}
                </div>
              </div>
              <div className="w-full self-center">
                <div className="w-full self-center">
                  <div className="w-full self-center">
                    {card.is_default ? (
                      <div className="w-full p-1 rounded bg-[#EDEEFC] text-blue500">
                        Default Card
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : variant === "beta" ? (
        <div
          className={`w-full bg-[#FAFAFA] px-4 py-4 rounded ${
            card.is_default ? "border border-[#4856DD]" : ""
          }`}
        >
          <div className="w-full flex justify-between">
            <div className="w-[70%] flex gap-x-2">
              <div className="w-[30%] self-center">
                <CardTypeIcon type={card.brand} />
              </div>
              <div className="w-[70%] self-center">
                <div className="space-y-3">
                  <div className="capitalize font-bold">{card.brand}</div>
                  <div className="text-black500 flex gap-x-4">
                    <div>****</div>
                    <div>****</div>
                    <div>****</div>
                    <div>****</div>
                    <div>{card.last4}</div>
                  </div>
                  <div className="w-full self-center">
                    <div className="self-center text-black500">
                      <span>Expiry: </span>
                      <span>
                        {" "}
                        {card.exp_month}/{card.exp_year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[30%] flex flex-row-reverse">
              <div>
                {isPaymentChoice ? (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2C6.49 2 2 6.49 2 12C2 17.51 6.49 22 12 22C17.51 22 22 17.51 22 12C22 6.49 17.51 2 12 2ZM16.78 9.7L11.11 15.37C10.97 15.51 10.78 15.59 10.58 15.59C10.38 15.59 10.19 15.51 10.05 15.37L7.22 12.54C6.93 12.25 6.93 11.77 7.22 11.48C7.51 11.19 7.99 11.19 8.28 11.48L10.58 13.78L15.72 8.64C16.01 8.35 16.49 8.35 16.78 8.64C17.07 8.93 17.07 9.4 16.78 9.7Z"
                      fill="#4856DD"
                    />
                  </svg>
                ) : null}
              </div>
            </div>
          </div>
          <div className="w-full flex flex-row-reverse laptop:hidden">
            <div>
              <div className="w-full self-center">
                <div className="w-full self-center">
                  <div className="w-full self-center">
                    {card.is_default ? (
                      <div className="w-full p-1 rounded bg-[#EDEEFC] text-blue500">
                        Default Card
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {showRemoveCardModal ? (
        <div>
          <Modal
            isOpen={showRemoveCardModal}
            onClose={() => {
              setShowRemoveCardModal(false);
            }}
          >
            <div className="w-full pb-8">
              <div className="space-y-12 px-4">
                <div className="w-full flex place-content-center ">
                  <div className="mt-8">
                    <WarningSign variant="red" />
                  </div>
                </div>
                <div className="space-y-4 text-center">
                  <div className="text-3xl font-bold text-red500">
                    Remove Card?
                  </div>
                  <div className="flex w-full place-content-center ">
                    <div className="w-3/5 text-base text-black600">
                      Are you sure you want to remove this card? You can still
                      use your other saved cards for billing.
                    </div>
                  </div>
                </div>

                <div className="w-full flex gap-x-2 place-content-center">
                  <div>
                    <Button
                      variant="secondaryBlack500"
                      onClick={() => {
                        setShowRemoveCardModal(false);
                      }}
                      width="medium"
                    >
                      <ButtonText>Cancel</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="primaryRed500"
                      onClick={() => {
                        setShowRemoveCardModal(false);
                        if (token) {
                          removeCard(card.id).then((response: any) => {
                            if (response?.status === 200) {
                              setShowCardRemovalStatusModal(true);
                              setTimeout(() => {
                                setShowCardRemovalStatusModal(false);
                                Router.reload();
                              }, 2000);
                            }
                          });
                        }
                      }}
                    >
                      <ButtonText>Remove Card</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
        </div>
      ) : null}

      {showDefaultCardRemovalModal ? (
        <CustomModal>
          <div className="w-full pb-8">
            <div className="space-y-12 px-4">
              <div className="w-full flex place-content-center ">
                <div className="mt-8">
                  <WarningSign variant="red" />
                </div>
              </div>
              <div className="space-y-4 text-center">
                <div className="text-3xl font-bold text-red500">
                  Remove Default Card?
                </div>
                <div className="flex w-full place-content-center ">
                  <div className="w-3/5 text-base text-black600">
                    This card is your default payment method. To remove it,
                    <br />
                    please first set another one as default or add a new card.
                  </div>
                </div>
              </div>

              <div className="w-full flex gap-x-2 place-content-center">
                <Button
                  onClick={() => {
                    setShowDefaultCardRemovalModal(false);
                  }}
                  width="large"
                  variant="secondaryBlack500"
                >
                  <ButtonText>Set a New Default Card</ButtonText>
                </Button>
              </div>
            </div>
          </div>
        </CustomModal>
      ) : null}

      {showDefaultCardSetModal ? (
        <CustomModal>
          <div className="w-full">
            <div className="w-full flex place-content-center text-center  overflow-y-scroll no-scrollbar">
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
                  Default Card Set Successfully
                </div>
                <div>
                  This card is your default payment method. All future charges
                  will be billed automatically to this card.
                </div>

                <div className="w-full border border-2 border-dashed" />

                <div className="space-y-12">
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
        </CustomModal>
      ) : /*
        <Modal
          isOpen={showDefaultCardSetModal}
          onClose={() => {
            Router.reload();
          }}
        >

          <div className="w-full">
            <div className="w-full flex place-content-center text-center  overflow-y-scroll no-scrollbar">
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
                  Default Card Set Successfully
                </div>
                <div>
                  This card is your default payment method. All future charges
                  will be billed automatically to this card.
                </div>

                <div className="w-full border border-2 border-dashed" />

                <div className="space-y-12">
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
        </Modal>
        */
      null}

      {showCardRemovalStatusModal ? (
        <Modal
          isOpen={showCardRemovalStatusModal}
          onClose={() => {
            setShowCardRemovalStatusModal(false);
          }}
        >
          <div className="w-full space-y-4 p-8 place-content-center">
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
            <div className="w-full text-center font-bold text-3xl text-green500">
              Card removed successfully!
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

export default DebitCard;
