import React from "react";

function RemoveIcon() {
  return (
    <div className="">
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_dd_2906_25611)">
          <circle cx="17.1084" cy="13" r="11.52" fill="white" />
          <circle
            cx="17.1084"
            cy="13"
            r="11.37"
            stroke="#DEDEDE"
            strokeWidth="0.3"
          />
        </g>
        <path
          d="M20.6002 13.4498H13.4002C13.1542 13.4498 12.9502 13.2458 12.9502 12.9998C12.9502 12.7538 13.1542 12.5498 13.4002 12.5498H20.6002C20.8462 12.5498 21.0502 12.7538 21.0502 12.9998C21.0502 13.2458 20.8462 13.4498 20.6002 13.4498Z"
          fill="#FF352D"
          stroke="#FF2728"
          strokeWidth="0.6"
        />
        <defs>
          <filter
            id="filter0_dd_2906_25611"
            x="0.588379"
            y="0.47998"
            width="33.04"
            height="33.04"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feMorphology
              radius="2"
              operator="erode"
              in="SourceAlpha"
              result="effect1_dropShadow_2906_25611"
            />
            <feOffset dy="2" />
            <feGaussianBlur stdDeviation="2" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_2906_25611"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feMorphology
              radius="1"
              operator="erode"
              in="SourceAlpha"
              result="effect2_dropShadow_2906_25611"
            />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="3" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
            />
            <feBlend
              mode="normal"
              in2="effect1_dropShadow_2906_25611"
              result="effect2_dropShadow_2906_25611"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect2_dropShadow_2906_25611"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

export default RemoveIcon;
