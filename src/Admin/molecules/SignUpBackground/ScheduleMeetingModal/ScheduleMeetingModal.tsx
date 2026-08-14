import { useEffect, useState } from "react";
import Image from "next/image";
import router from "next/router";
import Button from "@/admin/atoms/Button";
import Backdrop from "../../Backdrop";
import styles from "./ScheduleMeetingModal.module.css";

type ScheduleMeetingModalProp = {
  closeModal: (arg: boolean) => void;
  preferedDate: string;
  preferedTime: string;
};

function ScheduleMeetingModal(props: ScheduleMeetingModalProp): JSX.Element {
  const { closeModal, preferedDate, preferedTime } = props;

  const [width, setWidth] = useState<number>(0);

  function handleWindowSizeChange() {
    setWidth(window.innerWidth);
  }
  useEffect(() => {
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  // Created {new Date(timestamp).toDateString()} {"- "}{" "}
  //       {new Date(timestamp).toLocaleTimeString()}

  const isMobile = width <= 768;

  return (
    <Backdrop>
      <div className={styles.frame} id="ScheduleMeetingModal">
        <div className={styles.innerFrame}>
          <div className="w-full flex justify-end p-2">
            <div
              className=" w-6 h-6 cursor-pointer "
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              onClick={() => {
                router.replace("/");
              }}
            >
              <img src="/icons/close-circle.svg" alt="close button" />
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <Image
              src="/images/tick-square.svg"
              width={isMobile ? 64 : 96}
              height={isMobile ? 64 : 96}
              alt="tick square"
            />
          </div>
          <div className="w-full text-center text-black text-[26px] phone:text-[16px] font-medium ">
            Meeting Scheduled Successfully
          </div>
          <div className="w-full text-center mt-2 text-[#555555] text-base phone:text-sm font-normal ">
            Thank you for scheduling your consultation with us.
          </div>

          <div className="w-full phone:h-auto mt-12 mx-auto phone:px-2 phone:mt-8 ">
            <div className="w-[90%] ml-[5%] phone:h-auto  p-4 phone:px-2 rounded-xl border border-[#c2c2c2] ">
              <div className="w-full h-9 justify-start items-center gap-2.5 inline-flex">
                <div className="w-full border-b text-[#262626] text-[16px] leading-9">
                  Meeting Details
                </div>
              </div>

              <div className="w-full bg-[#FAFAFA] p-4 mt-4 rounded-lg">
                <div className="flex flex-col  gap-y-4 phone:gap-y-4">
                  <div className="phone:w-full flex items-center">
                    <span>
                      <img
                        src="/icons/calendar.svg"
                        width={24}
                        height={24}
                        alt="calendar"
                      />
                    </span>
                    <span className="font-medium text-[20px] phone:text-[16px] ml-2 text-[#262626]">
                      {new Date(preferedDate).toDateString()}
                    </span>
                  </div>
                  <div className="phone:w-full flex items-center">
                    <span>
                      <img
                        src="/icons/clock.svg"
                        width={24}
                        height={24}
                        alt="clock"
                      />
                    </span>
                    <span className="font-medium text-[20px] phone:text-[16px] ml-2 text-[#262626]">
                      {new Date(preferedTime).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full mt-6 text-[#555555]">
                <div className=" font-medium w-full">What&apos;s Next?</div>
                <ul className="text-[16px]">
                  <li>
                    Check your inbox for the meeting link and calendar invite.
                  </li>
                  <li>
                    Prepare any questions or specific requirements you&apos;d
                    like to discuss.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="w-full h-8  mt-10 phone:h-auto phone:px-2 phone:mt-4 mb-2 flex phone:gap-2 justify-end items-center phone:justify-start phone:flex-col-reverse pr-[5%] phone:pr-auto ">
            <span className="phone:w-full phone:px-4 phone:mr-0 mr-4">
              <Button
                variant="landing-secondary2"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  closeModal(false);
                }}
              >
                <p className="py-1 w-full">Edit Meeting Information</p>
              </Button>
            </span>
            <span className="phone:w-full phone:px-4 phone:mr-0">
              <Button
                variant="landing-primary2"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  router.replace("/");
                }}
              >
                <p className="px-4 w-full">Go to Home Page</p>
              </Button>
            </span>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default ScheduleMeetingModal;
