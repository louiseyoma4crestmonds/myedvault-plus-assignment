import { useState } from "react";
import { getPackageByPeriod } from "src/pages/api/pricing";

type TogglerProps = {
  selectedPeriodPackages: (arg: any) => void;
};

function Toggler(props: TogglerProps): JSX.Element {
  const { selectedPeriodPackages } = props;
  const [period, setPeriod] = useState("monthly");

  const togglePeriods = (toggledPeriod: string) => {
    getPackageByPeriod(toggledPeriod).then((response: any) => {
      selectedPeriodPackages(response.data.data[0]);
    });
  };

  return (
    <div className="py-12 text-sm  w-full flex place-content-center">
      <div className="w2/4 phone:w-5/6 h-12 flex rounded-full justify-between text-white shadow-lg bg-[#F6F5FFCC] border inset-shadow-sm ">
        <div
          role="button"
          tabIndex={0}
          onKeyDown={() => {
            setPeriod("monthly");
            togglePeriods("monthly");
          }}
          onClick={() => {
            setPeriod("monthly");
            togglePeriods("monthly");
          }}
          className={
            period === "monthly"
              ? "h-5 self-center flex place-content-center h-full bg-blue500 rounded-full px-6 py-3 "
              : "h-5 self-center flex place-content-center h-full text-black rounded-full px-6 py-3 "
          }
        >
          <div className="self-center">MONTHLY</div>
        </div>
        <div
          className={
            period === "yearly"
              ? "h-5 self-center flex place-content-center h-full bg-blue500 rounded-full px-6 py-3 "
              : "h-5 self-center flex place-content-center h-full text-black rounded-full px-6 py-3 "
          }
        >
          <div
            role="button"
            tabIndex={0}
            onKeyDown={() => {
              setPeriod("yearly");
              togglePeriods("yearly");
            }}
            onClick={() => {
              setPeriod("yearly");
              togglePeriods("yearly");
            }}
            className="self-center px-1 flex gap-x-1 text-center"
          >
            <div className="self-center">YEARLY</div>
            <div className="w-3/4 px-[6px] self-center rounded-full text-xs bg-primaryOne50 text-primaryOne500">
              15% Off
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Toggler;
