import Router from "next/router";
import { useRef } from "react";
import Backdrop from "@/admin/molecules/Backdrop";
import { useOnClickOutside } from "usehooks-ts";
import Button from "@/admin/atoms/Button";
import styles from "./TrialAccountUpgradeModal.module.css";

type TrialAccountUpgradeModalProp = {
  closeButton: (arg: boolean) => void;
  isMobile: boolean | undefined;
};

function TrialAccountUpgradeModal(
  props: TrialAccountUpgradeModalProp
): JSX.Element {
  const { closeButton, isMobile } = props;
  const dropdownRef = useRef<HTMLDivElement>(null);
  // const [isMobile, setIsMobile] = useState(false);

  // function handleWindowSizeChange() {
  //   setIsMobile(window.innerWidth <= 768);
  // }

  // useEffect(() => {
  //   window.addEventListener("resize", handleWindowSizeChange);
  //   return () => {
  //     window.removeEventListener("resize", handleWindowSizeChange);
  //   };
  // }, []);

  useOnClickOutside(dropdownRef, () => closeButton(false));

  return (
    <Backdrop>
      <div className={styles.frame} ref={dropdownRef}>
        <div
          className="w-full px-4 pt-2 phone:invisible phone:h-0 phone:w-0 flex justify-end"
          tabIndex={0}
          role="button"
          onKeyDown={() => {}}
          onClick={() => {
            closeButton(false);
          }}
        >
          <img
            src="/icons/closeButton.svg"
            className="cursor-pointer phone:invisible"
            alt="closeButton"
            width={20}
            height={20}
          />
        </div>

        <div className={styles.innerFrame}>
          <div className={styles.leftPane}>
            <div
              className="w-full mb-2 invisible desktop:invisible desktop:h-0 tablet:invisible tablet:h-0 phone:visible phone:h-[20px] flex justify-end"
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              onClick={() => {
                closeButton(false);
              }}
            >
              <img
                src="/icons/closeButton.svg"
                className="cursor-pointer phone:invisible"
                alt="closeButton"
                width={20}
                height={20}
              />
            </div>
            <div className="w-full h-full bg-primaryTwo50 flex  flex-col justify-center rounded-lg p-4 mb-4 ">
              <div className="w-full flex justify-end invisible phone:visible w-0 h-0 phone:w-auto phone:h-auto">
                <span
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {}}
                  onClick={() => {
                    closeButton(false);
                  }}
                >
                  <img
                    src="/icons/close-circle.svg"
                    className="cursor-pointer invisible phone:visible  w-0 h-0 phone:w-auto phone:h-auto"
                    alt="closeButton"
                    width={20}
                    height={20}
                  />
                </span>
              </div>
              <div className="w-full h-[100px] phone:h-[80px] flex justify-center">
                <span>
                  <img
                    src="/icons/image-6.svg"
                    width={isMobile ? 80 : 100}
                    height={isMobile ? 80 : 100}
                    alt="ef"
                  />
                </span>
              </div>
              <div className="w-full text-[16px] font-bold text-center leading-[150%] phone:leading-[135%]">
                Upgrade to Premium for Full Access
              </div>
              <div className="w-full text-[12px] text-[#7B7B7B] leading-[150%] mt-4 phone:mt-2 text-center">
                Get Unlimited seamless access to all features an scale better.
              </div>
            </div>
          </div>
          <div className={styles.rightPane}>
            <div className="invisible w-0 h-0 phone:visible phone:pb-2 phone:w-full flex justify-end invisible phone:visible w-0 h-0 phone:w-auto phone:h-auto">
              <span
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
                onClick={() => {
                  closeButton(false);
                }}
              >
                <img
                  src="/icons/close-circle.svg"
                  className="cursor-pointer invisible phone:visible  w-0 h-0 phone:w-auto phone:h-auto"
                  alt="closeButton"
                  width={20}
                  height={20}
                />
              </span>
            </div>

            <div className={styles.rightInner}>
              <div className="invisible w-0 h-0 phone:visible phone:w-full phone:h-full bg-primaryTwo50 flex  flex-col justify-center rounded-lg p-4 mb-4 ">
                <div className="w-full h-[100px] phone:h-[80px] flex justify-center">
                  <span>
                    <img
                      src="/icons/image-6.svg"
                      width={isMobile ? 80 : 100}
                      height={isMobile ? 80 : 100}
                      alt="ef"
                    />
                  </span>
                </div>
                <div className="w-full text-[16px] font-bold text-center leading-[150%] phone:leading-[135%]">
                  Upgrade to Premium for Full Access
                </div>
                <div className="w-full text-[12px] text-[#7B7B7B] leading-[150%] mt-4 phone:mt-2 text-center">
                  Get Unlimited seamless access to all features an scale better.
                </div>
              </div>

              <div className="text-[#FC4409] text-[14px] leading-[150%] px-4 font-semibold">
                With Full Access, you’ll enjoy:
              </div>
              <div className="w-full  mt-6 px-4 flex flex-col gap-y-4">
                <div className="flex items-center gap-x-2">
                  <img
                    src="/icons/tickCircle.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <div>
                    <span className="font-semibold text-[#262626]">
                      Unlimited users{" "}
                    </span>
                    <span className="text-[#555555]">
                      - Scale your training without limit.
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-x-2">
                  <img
                    src="/icons/tickCircle.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <div>
                    <span className="font-semibold text-[#262626]">
                      Unlimited course creation{" "}
                    </span>
                    <span className="text-[#555555]">
                      - Create as many courses, modules, and tasks as you need
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-x-2">
                  <img
                    src="/icons/tickCircle.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <div>
                    <span className="font-semibold text-[#262626]">
                      Advanced event management{" "}
                    </span>
                    <span className="text-[#555555]">
                      - Host and manage events with full reporting
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-x-2">
                  <img
                    src="/icons/tickCircle.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <div>
                    <span className="font-semibold text-[#262626]">
                      Full video library access{" "}
                    </span>
                    <span className="text-[#555555]">
                      - Upload, organize contents without limits
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-x-2">
                  <img
                    src="/icons/tickCircle.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                  <div>
                    <span className="font-semibold text-[#262626]">
                      Priority support{" "}
                    </span>
                    <span className="text-[#555555]">
                      - Get faster help whenever you need it.
                    </span>
                  </div>
                </div>

                {!isMobile && (
                  <div className="w-full  flex justify-start">
                    <Button
                      variant="primaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      onClick={() => {
                        Router.push(
                          {
                            pathname:
                              "/admin-portal/settings/billing-&-subscription",
                          },
                          "/admin-portal/settings/billing-&-subscription"
                        );
                      }}
                      id="upgrade-to-premium-btn"
                    >
                      Upgrade for Full Access
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* {isMobile && (
          <div className="w-full mt-2 flex justify-start">
            <Button
              variant="primaryPrimaryTwo500"
              width={isMobile ? "full" : "normal"}
              onClick={() => {
                Router.replace(
                  {
                    pathname: "/admin-portal/settings/billing-&-subscription",
                  },
                  "/admin-portal/settings/billing-&-subscription"
                );
              }}
              id="upgrade-to-premium-btn"
            >
              <span className="w-full"> Upgrade for Full Access</span>
            </Button>
          </div>
        )} */}

          {isMobile && (
            <div className={styles.mobileButtonArea}>
              <Button
                variant="primaryPrimaryTwo500"
                width="full"
                onClick={() => {
                  Router.push(
                    {
                      pathname: "/admin-portal/settings/billing-&-subscription",
                    },
                    "/admin-portal/settings/billing-&-subscription"
                  );
                }}
                id="upgrade-to-premium-btn"
              >
                <p className="w-full"> Upgrade for Full Access</p>
              </Button>
            </div>
          )}
        </div>
      </div>
    </Backdrop>
  );
}

export default TrialAccountUpgradeModal;
