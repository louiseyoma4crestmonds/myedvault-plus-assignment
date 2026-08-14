import { useEffect, useState } from "react";
import styles from "./SignupPageNavMenu.module.css";

export type SignupPageNavMenuProp = {
  currentTab: number;
  isMobile: boolean;
  component: ComponentType;
  setCurrentTab: (arg: number) => void;
  disableBtn: boolean;
  checkInputFilds: () => void;
};

type ComponentType = "contact-us" | "sign-up";

function SignupPageNavMenu(props: SignupPageNavMenuProp): JSX.Element {
  const {
    currentTab,
    isMobile,
    component,
    setCurrentTab,
    disableBtn,
    checkInputFilds,
  } = props;

  const [tabStyle, setTabStyle] = useState([
    "border-[#4856DD] text-[#4856DD] font-bold ",
    "border-[#555555] text-[#555555] font-normal",
    "border-[#555555] text-[#555555] font-normal",
  ]);

  const [circleStyle, setCircleStyle] = useState([
    "border-[#4856DD] border-2 font-bold text-[#4856DD]",
    "border-[#555555] border text-[#555555] font-normal",
    "border-[#555555] border text-[#555555] font-normal",
  ]);

  useEffect(() => {
    setTabStyle(
      tabStyle.map((items, index: number) => {
        if (index === currentTab - 1) {
          return "border-[#4856DD] text-[#4856DD] font-bold ";
        }
        return "border-[#555555] text-[#555555] font-normal";
      })
    );
    setCircleStyle(
      circleStyle.map((items: any, index: number) => {
        if (index === currentTab - 1) {
          return "border-[#4856DD] border-2 font-bold text-[#4856DD]";
        }
        return "border-[#555555] border text-[#555555] font-normal";
      })
    );
  }, [currentTab]);

  return (
    <div
      className={`${styles.frame}  ${
        component === "sign-up" ? "w-full " : "w-fit gap-x-8"
      } `}
    >
      <div
        className={`${styles.tabFrame} ${
          component === "sign-up" ? "w-1/3" : ""
        }  gap-x-4 justify-start ${tabStyle[0]} ${
          currentTab === 1
            ? "phone:visible phone:w-full phone:gap-x-0 phone:px-4"
            : "phone:invisible phone:w-0 phone:h-0"
        }`}
        tabIndex={0}
        onKeyDown={() => {}}
        role="button"
        onClick={() => {
          if (currentTab > 1) {
            setCurrentTab(1);
          }
        }}
      >
        <div className={`${styles.numberCycle} ${circleStyle[0]}`}>
          1
          {isMobile ? (
            <span className="font-normal text-[12px]">
              /{component === "sign-up" ? "4" : "2"}
            </span>
          ) : (
            ""
          )}
        </div>
        <div className="phone:ml-6  cursor-pointer">
          {component === "sign-up"
            ? isMobile
              ? "Account Information"
              : "Account Info"
            : isMobile
            ? "Business Information"
            : "Business Info"}
        </div>
        <img
          src="/icons/chevron-double-right1.svg"
          width={16}
          height={16}
          alt="chevron"
          className="phone:invisible"
        />
      </div>
      <div
        className={`${styles.tabFrame} ${
          component === "sign-up" ? "w-1/3" : ""
        } gap-x-4 justify-center  ${tabStyle[1]} ${
          currentTab === 2
            ? "phone:visible phone:w-full phone:justify-start"
            : "phone:invisible phone:w-0 phone:h-0"
        }`}
        tabIndex={0}
        onKeyDown={() => {}}
        role="button"
        onClick={() => {
          if (currentTab > 2 || !disableBtn) {
            setCurrentTab(2);
          } else {
            checkInputFilds();
          }
        }}
      >
        <div className={`${styles.numberCycle} ${circleStyle[1]}`}>
          2
          {isMobile ? (
            <span className="font-normal text-[12px]">
              /{component === "sign-up" ? "4" : "2"}
            </span>
          ) : (
            ""
          )}
        </div>
        <div className="cursor-pointer">
          {component === "sign-up"
            ? "Company Setup"
            : "Schedule a Consultation"}
        </div>
        {component === "sign-up" && (
          <img
            src="/icons/chevron-double-right1.svg"
            width={16}
            height={16}
            alt="chevron"
            className="phone:invisible"
          />
        )}
      </div>
      {component === "sign-up" && (
        <div
          className={`${styles.tabFrame} w-1/3 gap-x-4 justify-end  ${
            tabStyle[2]
          } ${
            currentTab === 3
              ? "phone:visible phone:w-full phone:justify-start"
              : "phone:invisible phone:w-0 phone:h-0"
          }`}
          tabIndex={0}
          onKeyDown={() => {}}
          role="button"
          onClick={() => {
            setCurrentTab(3);
          }}
        >
          <div className={`${styles.numberCycle} ${circleStyle[2]}`}>
            3
            {isMobile ? (
              <span className="font-normal text-[12px]">
                /{component === "sign-up" ? "4" : "2"}
              </span>
            ) : (
              ""
            )}
          </div>
          <div className="cursor-pointer">Verify Account</div>
          {component === "sign-up" && (
            <img
              src="/icons/chevron-double-right1.svg"
              width={16}
              height={16}
              alt="chevron"
              className="phone:invisible"
            />
          )}
        </div>
      )}
      {component === "sign-up" && (
        <div
          className={`${styles.tabFrame} w-1/4 gap-x-4 justify-end  ${
            tabStyle[2]
          } ${
            currentTab === 4
              ? "phone:visible phone:w-full phone:justify-start"
              : "phone:invisible phone:w-0 phone:h-0"
          }`}
          tabIndex={0}
          onKeyDown={() => {}}
          role="button"
          onClick={() => {
            setCurrentTab(4);
          }}
        >
          <div className={`${styles.numberCycle} ${circleStyle[2]}`}>
            4
            {isMobile ? (
              <span className="font-normal text-[12px]">
                /{component === "sign-up" ? "4" : "2"}
              </span>
            ) : (
              ""
            )}
          </div>
          <div className="cursor-pointer">Payment</div>
        </div>
      )}
    </div>
  );
}

export default SignupPageNavMenu;
