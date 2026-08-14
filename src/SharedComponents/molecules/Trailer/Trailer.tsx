import React from "react";
import { TrailerProps } from "./Trailer.types";

function MainSearchBox(props: TrailerProps) {
  const { pageRoute, possibleRoutes, isStarterPack } = props;

  return (
    <div className="w-full flex place-content-center">
      <div className="w-full laptop:hidden border rounded-xl py-3 px-4 flex gap-x-2 text-blue500 font-bold text-base">
        {possibleRoutes.map((route: any) => (
          <div className="">
            {route.route === pageRoute ? (
              <div className="flex gap-x-4">
                <div
                  className={`w-12 h-12 self-center rounded-full border-2 ${
                    pageRoute === route.route
                      ? "border-blue500 text-blue500"
                      : ""
                  } text-center flex place-content-center`}
                >
                  <div className="self-center">{route.id}</div>
                </div>
                <div
                  className={`self-center capitalize ${
                    pageRoute === route.route ? " text-blue500" : ""
                  }`}
                >
                  {route.route.replace("-", " ")}
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="w-auto inline-block phone:hidden">
        <div>
          <div className=" border rounded-xl py-3 px-4 flex gap-x-4 text-black600 font-bold text-base">
            {possibleRoutes.map((route: any) => (
              <div className="flex gap-x-4">
                <div
                  className={`w-12 h-12 self-center rounded-full border-2 ${
                    pageRoute === route.route
                      ? "border-blue500 text-blue500"
                      : ""
                  } text-center flex place-content-center`}
                >
                  <div className="self-center">{route.id}</div>
                </div>
                <div
                  className={`self-center capitalize ${
                    pageRoute === route.route ? " text-blue500" : ""
                  }`}
                >
                  {route.route.replace("-", " ")}
                </div>
                <div className="self-center">
                  {route.route === "payment" ? (
                    ""
                  ) : isStarterPack &&
                    route.route === "account-verification" ? (
                    ""
                  ) : (
                    <svg
                      width="11"
                      height="10"
                      viewBox="0 0 11 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.39338 9.66683C6.21778 9.66679 6.04613 9.6121 5.90014 9.50966C5.75414 9.40723 5.64036 9.26166 5.57316 9.09135C5.50597 8.92104 5.48838 8.73364 5.52263 8.55284C5.55688 8.37204 5.64142 8.20595 5.76557 8.07559L8.68974 5.00589L5.76557 1.9362C5.68076 1.8502 5.61311 1.74734 5.56657 1.63361C5.52003 1.51988 5.49553 1.39756 5.49451 1.27378C5.49348 1.15001 5.51595 1.02726 5.5606 0.912696C5.60525 0.798134 5.67119 0.694053 5.75456 0.606527C5.83794 0.519002 5.93709 0.449784 6.04622 0.402913C6.15535 0.356041 6.27228 0.332456 6.39019 0.333531C6.50809 0.334607 6.62462 0.360322 6.73296 0.409178C6.8413 0.458033 6.93928 0.529049 7.0212 0.618082L10.5732 4.34683C10.7397 4.52165 10.8332 4.75871 10.8332 5.00589C10.8332 5.25307 10.7397 5.49014 10.5732 5.66495L7.0212 9.3937C6.8547 9.56853 6.62887 9.66678 6.39338 9.66683Z"
                        fill="#7B7B7B"
                      />
                      <path
                        d="M1.06541 9.66683C0.88981 9.66679 0.718162 9.6121 0.572167 9.50966C0.426171 9.40723 0.312384 9.26166 0.245189 9.09135C0.177995 8.92104 0.16041 8.73364 0.194657 8.55284C0.228905 8.37204 0.313448 8.20595 0.437599 8.07559L3.36177 5.00589L0.437599 1.9362C0.352786 1.8502 0.285136 1.74734 0.238597 1.63361C0.192059 1.51988 0.167562 1.39756 0.166537 1.27378C0.165513 1.15001 0.18798 1.02726 0.23263 0.912696C0.277279 0.798134 0.343215 0.694053 0.426592 0.606527C0.509968 0.519002 0.609114 0.449784 0.718246 0.402913C0.827377 0.356041 0.944308 0.332456 1.06222 0.333531C1.18012 0.334607 1.29665 0.360322 1.40498 0.409178C1.51332 0.458033 1.61131 0.529049 1.69322 0.618082L5.24521 4.34683C5.41168 4.52165 5.5052 4.75871 5.5052 5.00589C5.5052 5.25307 5.41168 5.49014 5.24521 5.66495L1.69322 9.3937C1.52673 9.56853 1.3009 9.66678 1.06541 9.66683Z"
                        fill="#7B7B7B"
                      />
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainSearchBox;
