import React from "react";

function EmptyStateVideoIcon() {
  return (
    <div className="w-full text-center">
      <div className="inline-block phone:hidden ">
        <svg
          width="192"
          height="192"
          viewBox="0 0 192 192"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.4"
            d="M129.52 16H62.48C33.36 16 16 33.36 16 62.48V129.44C16 158.64 33.36 176 62.48 176H129.44C158.56 176 175.92 158.64 175.92 129.52V62.48C176 33.36 158.64 16 129.52 16Z"
            fill="#555555"
          />
          <path
            d="M72.7998 95.9999V84.1599C72.7998 68.8799 83.5998 62.7199 96.7998 70.3199L107.04 76.2399L117.28 82.1599C130.48 89.7599 130.48 102.24 117.28 109.84L107.04 115.76L96.7998 121.68C83.5998 129.28 72.7998 123.04 72.7998 107.84V95.9999Z"
            fill="#555555"
          />
        </svg>
      </div>
      <div className="inline-block laptop:hidden tablet:hidden desktop:hidden plasma:hidden">
        <svg
          width="97"
          height="96"
          viewBox="0 0 97 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.4"
            d="M65.26 8H31.74C17.18 8 8.5 16.68 8.5 31.24V64.72C8.5 79.32 17.18 88 31.74 88H65.22C79.78 88 88.46 79.32 88.46 64.76V31.24C88.5 16.68 79.82 8 65.26 8Z"
            fill="#555555"
          />
          <path
            d="M36.9 48V42.08C36.9 34.44 42.3 31.36 48.9 35.16L54.02 38.12L59.14 41.08C65.74 44.88 65.74 51.12 59.14 54.92L54.02 57.88L48.9 60.84C42.3 64.64 36.9 61.52 36.9 53.92V48Z"
            fill="#555555"
          />
        </svg>
      </div>
    </div>
  );
}
export default EmptyStateVideoIcon;
