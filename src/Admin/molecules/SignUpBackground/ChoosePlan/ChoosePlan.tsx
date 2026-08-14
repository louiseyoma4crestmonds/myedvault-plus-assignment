// import { useRouter } from "next/router";
// import Button from "@/admin/atoms/Button";
import styles from "./ChoosePlan.module.css";

type ChoosePlanType = {
  setDisplayPlan?: (arg: boolean) => void;
  period: string;
};

function ChoosePlan(props: ChoosePlanType): JSX.Element {
  // const router = useRouter();

  const { setDisplayPlan, period } = props;

  console.log(setDisplayPlan, period);

  return (
    <div className={styles.frame}>
      {/*
      <div className={styles.leftPane}>
        <img
          src="/images/landing-page-image/choosePlanImage.svg"
          className="z-0 w-full h-full object-cover absolute top-0 left-0 border rounded-3xl"
          alt=""
        />
        <div className="w-full z-10 h-full relative ">
          <div className="w-full flex">
            <img src="/icons/Other-03.svg" className="w-10 h-10" alt="" />
            <span className="text-[#262626] phone:text-[24px] leading-[120%] text-[36px] font-medium ml-4">
              Starter Plan
            </span>
          </div>
          <div className="w-full text-[#7B7B7B] leading-[150%] text-[20px] phone:text-[16px] mt-4">
            Perfect for small teams looking to kickstart their training.
          </div>
          <div className="w-full mt-[16px] mb-[24px] text-[#4856DD] leading-[120%] text-[48px] phone:text-[32px] font-bold ">
            £0
          </div>
          <div className="border " />
          <div className="w-full mt-8 flex flex-col gap-y-4 phone:mb-14 phone:pb-[24px]  text-[18px] phone:text-[14px]">
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium leading-[150%]">
                Unlimited Access duration
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium  leading-[150%]">
                Limited to 10 users
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium  leading-[150%]">
                Up to 2 courses (3 modules, 2 tasks each)
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium  leading-[150%]">
                Upload to 2 video categories (3 videos per category)
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium leading-[150%]">
                Basic Event Manager (1 open events at a time)
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium leading-[150%]">
                Full access to course Notes
              </span>
            </div>
          </div>

          <div className="w-full absolute bottom-4 phone:relative">
            <Button
              variant="landing-secondary2"
              onClick={() => {
                if (setDisplayPlan) {
                  setDisplayPlan(false);
                } else {
                  router.push({
                    pathname: "/sign-up",
                    query: {
                      displayParam: "showplan",
                    },
                  });
                }
              }}
              id="start-free-trial"
            >
              <p className="w-full">Start Free Starter Plan </p>
            </Button>
          </div>
        </div>
      </div>
      <div className={styles.rightPane}>
        <img
          src="/images/landing-page-image/choosePlanImage.svg"
          className="z-0 w-full h-full object-cover absolute top-0 left-0 border rounded-3xl"
          alt=""
        />
        <div className="w-full z-10 h-full relative">
          <div className="w-full flex">
            <img src="/icons/Other-03.svg" className="w-10 h-10" alt="" />
            <span className="text-[#262626] leading-[120%] text-[36px] phone:text-[24px] font-medium ml-4">
              Package Plans
            </span>
          </div>
          <div className="w-full text-[#7B7B7B] leading-[150%] text-[20px] phone:text-[16px] mt-4">
            Suitable for large-scale operations requiring advanced features.
          </div>
          <div className="w-full h-16 mt-[16px] mb-[20px] ">
            <div className="h-[58px] inline px-4 py-2 text-[28px] phone:text-[20px] text-[#4856DD] font-medium bg-[#EEE7F8] rounded-3xl">
              Custom Pricing
            </div>
          </div>
          <div className="border " />
          <div className="w-full mt-8 flex flex-col gap-y-4 phone:mb-20 text-[18px] phone:text-[14px]">
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium  leading-[150%]">
                Unlimited courses, videos, and users
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium  leading-[150%]">
                Full access to course creation (unlimited courses, modules &
                tasks)
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium  leading-[150%]">
                Full access to events with reporting
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium leading-[150%]">
                Unlimited video uploads across all categories
              </span>
            </div>
            <div className="w-full flex">
              <img src="/icons/Small.svg" width={22} height={22} alt="" />
              <span className=" ml-2 font-medium leading-[150%]">
                Full access to My Notes
              </span>
            </div>
          </div>

          <div className="w-full absolute bottom-4 phone:relative">
            <Button
              variant="landing-secondary2"
              onClick={() => {
                router.push("/contact-us");
              }}
              id="contact-us-button"
            >
              <p className="w-full">Contact Us </p>
            </Button>
          </div>
        </div>
      </div>
      */}
    </div>
  );
}

export default ChoosePlan;
