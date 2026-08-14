import React from "react";

function RoundedTick() {
  return (
    <div className="w-full text-center">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_i_134_2548)">
          <path
            d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM1.45757 8C1.45757 11.6133 4.38672 14.5424 8 14.5424C11.6133 14.5424 14.5424 11.6133 14.5424 8C14.5424 4.38672 11.6133 1.45757 8 1.45757C4.38672 1.45757 1.45757 4.38672 1.45757 8Z"
            fill="#05AA4B"
          />
        </g>
        <path
          d="M11.1878 5.19111L6.78535 9.59357L4.81468 7.62291C4.55987 7.36809 4.14704 7.36809 3.89228 7.62291C3.63747 7.87772 3.63747 8.29055 3.89228 8.54531L6.32408 10.9771C6.45097 11.104 6.61866 11.1685 6.78527 11.1685C6.95191 11.1685 7.11853 11.105 7.24647 10.9771L12.1101 6.11351C12.3649 5.8587 12.3649 5.44587 12.1101 5.19111C11.8553 4.9363 11.4425 4.9363 11.1877 5.19111H11.1878Z"
          fill="#05AA4B"
        />
        <defs>
          <filter
            id="filter0_i_134_2548"
            x="0"
            y="0"
            width="16"
            height="19.6682"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="3.66825" />
            <feGaussianBlur stdDeviation="3.05687" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
            />
            <feBlend
              mode="normal"
              in2="shape"
              result="effect1_innerShadow_134_2548"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
export default RoundedTick;
