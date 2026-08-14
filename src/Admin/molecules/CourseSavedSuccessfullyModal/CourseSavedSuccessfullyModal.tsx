import Router from "next/router";
import { useSession } from "next-auth/react";
import { useRef, useEffect, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import Image from "next/image";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import Backdrop from "../Backdrop";
import Button from "../../atoms/Button";
import styles from "./CourseSavedSuccessfullyModal.module.css";

type CourseSavedSuccessfullyModalProp = {
  // closeModal: (arg: boolean) => void;
  // toggleCoursePageNCreateTaskPage: (arg: boolean) => void;
  // resetValues: () => void;
  courseFinalDetail: any;
  courseFinalOtherDetail:
    | {
        taskType: string;
        hasModule: string;
        hasQuiz: string;
      }
    | undefined;
};

function CourseSavedSuccessfullyModal(
  props: CourseSavedSuccessfullyModalProp
): JSX.Element {
  const { data: session } = useSession();
  const {
    // closeModal,
    // toggleCoursePageNCreateTaskPage,
    // resetValues,
    courseFinalDetail,
    courseFinalOtherDetail,
  } = props;

  const [width, setWidth] = useState<number>(0);
  const [displayUpgradeModal, setDisplayUpgradeModal] = useState(false);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    localStorage.clear();
    Router.push("/admin-portal/course-library/all-courses");
    // closeModal(false);
    // toggleCoursePageNCreateTaskPage(true);
  });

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

  const isMobile = width <= 768;
  // ref={outerFrame}

  return (
    <Backdrop>
      <div className={styles.frame} id="ModuleSavedSuccessflly">
        {displayUpgradeModal && (
          <TrialAccountUpgradeModal
            closeButton={setDisplayUpgradeModal}
            isMobile={isMobile}
          />
        )}
        <div className={styles.innerFrame} ref={outerFrame}>
          <div className="w-full flex justify-end p-2">
            <div
              className=" w-6 h-6 cursor-pointer "
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              onClick={() => {
                // resetValues();
                // closeModal(false);
                localStorage.clear();
                Router.push("/admin-portal/course-library/all-courses");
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
              alt="tick squre"
            />
          </div>
          <div className="w-full text-center text-black text-[26px] phone:text-[16px] font-medium ">
            Course Saved Successfully
          </div>
          <div className="w-full text-center mt-2 text-[#555555] text-base phone:text-sm font-normal ">
            Click on the button below to add another module
          </div>

          <div className="w-full phone:h-auto mt-12 mx-auto phone:mt-8 ">
            <div className="w-full ml-[5%] mb-2">
              <div className="w-[90%] text-neutral-800 text-base font-medium ">
                Course Summary
              </div>
            </div>
            <div className="w-[90%] ml-[5%] phone:h-auto  p-4 phone:px-2 rounded-xl border border-[#c2c2c2] ">
              <div className="w-full h-9 justify-start items-center gap-2.5 inline-flex">
                <div className="text-neutral-800 text-2xl font-bold font-['GT Walsheim Pro'] leading-9">
                  {courseFinalDetail.title}
                </div>
              </div>
              <div className="w-full mt-4 text-[#555555] text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                Introduction:
              </div>
              <div className="w-full line-clamp-4 text-neutral-800 text-sm font-normal font-['GT Walsheim Pro'] leading-[21px]">
                {
                  <div
                    dangerouslySetInnerHTML={{
                      __html: courseFinalDetail.description,
                    }}
                  />
                }
              </div>

              <div className="w-full mt-10 p-4 bg-neutral-50">
                <div className=" h-6 justify-start items-center gap-2.5 inline-flex">
                  <div className="text-neutral-800 text-base font-medium ">
                    Module Summary
                  </div>
                </div>
                <div className="h-[0px] mt-4 border border-[#dedede]" />
                {/* <div className="h-[23px] mt-4 flex-col justify-center items-start gap-2 inline-flex">
                                <div className="w-full justify-start items-center gap-2.5 inline-flex">
                                    <div className="text-neutral-800 text-lg font-bold ">Introduction to Product Design</div>
                                </div>
                            </div> */}
                <div className="w-full h-6 mt-4 phone:mt-2 phone:h-auto grid grid-cols-3 phone:flex phone:flex-col phone:gap-2">
                  <div className="h-6 justify-start items-center gap-1 inline-flex">
                    <div className="text-[#555555] text-base font-normal font-['GT Walsheim Pro'] leading-normal">
                      Type:
                    </div>
                    <div className="text-neutral-800 text-base font-medium font-['GT Walsheim Pro'] leading-normal">
                      {courseFinalOtherDetail?.taskType}
                    </div>
                  </div>

                  <div className="h-6 justify-start items-center gap-1 inline-flex">
                    <div className="text-[#555555] text-base font-normal font-['GT Walsheim Pro'] leading-normal">
                      Task:
                    </div>
                    <div className="text-neutral-800 text-base font-medium font-['GT Walsheim Pro'] leading-normal">
                      {courseFinalOtherDetail?.hasModule}
                    </div>
                  </div>

                  <div className="h-6 justify-start items-center gap-1 inline-flex">
                    <div className="text-[#555555] text-base font-normal font-['GT Walsheim Pro'] leading-normal">
                      Quiz:
                    </div>
                    <div className="text-neutral-800 text-base font-medium font-['GT Walsheim Pro'] leading-normal">
                      {courseFinalOtherDetail?.hasQuiz}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-8  mt-10 phone:h-auto phone:mt-4 mb-2 flex phone:gap-2 justify-end items-center phone:justify-start phone:flex-col-reverse pr-[5%] phone:pr-0 ">
            <span className="phone:w-full phone:px-4 phone:mr-0 mr-4">
              <Button
                variant="secondaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  localStorage.removeItem("course-preference");
                  localStorage.removeItem("module-title");
                  localStorage.removeItem("module-duration");
                  localStorage.removeItem("module-position");
                  localStorage.removeItem("saveNAdTask");

                  if (
                    Number(localStorage.getItem("taskSize")) >= 3 &&
                    session?.user.user.token.token.userData.data[0].user
                      .is_trial_account === true
                  ) {
                    setDisplayUpgradeModal(true);
                  } else {
                    Router.push(
                      "/admin-portal/course-library/create-course/module-preference"
                    );
                  }
                }}
              >
                <p className="py-1 w-full">Add Another Module</p>
              </Button>
            </span>
            <span className="phone:w-full phone:px-4 phone:mr-0">
              <Button
                variant="primaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                onClick={() => {
                  // closeModal(false);
                  // toggleCoursePageNCreateTaskPage(true);
                  localStorage.clear();
                  Router.push("/admin-portal/course-library/all-courses");
                }}
              >
                <p className="px-4 w-full">See Course List</p>
              </Button>
            </span>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default CourseSavedSuccessfullyModal;
