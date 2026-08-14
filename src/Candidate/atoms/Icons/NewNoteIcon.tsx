function NewNoteIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 92 93"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_dd_6907_20609)">
        <circle cx="46" cy="35" r="32" fill="#4856DD" />
        <g clipPath="url(#clip0_6907_20609)">
          <path
            d="M44.8571 33.8571V27H47.1429V33.8571H54V36.1429H47.1429V43H44.8571V36.1429H38V33.8571H44.8571Z"
            fill="white"
            stroke="white"
            strokeWidth="1.14286"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_dd_6907_20609"
          x="0.285715"
          y="0.714285"
          width="91.4286"
          height="91.4286"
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
          <feOffset dy="4.57143" />
          <feGaussianBlur stdDeviation="3.42857" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_6907_20609"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="3.42857"
            operator="erode"
            in="SourceAlpha"
            result="effect2_dropShadow_6907_20609"
          />
          <feOffset dy="11.4286" />
          <feGaussianBlur stdDeviation="8.57143" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_6907_20609"
            result="effect2_dropShadow_6907_20609"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect2_dropShadow_6907_20609"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_6907_20609">
          <rect
            width="27.4286"
            height="27.4286"
            fill="white"
            transform="translate(32.2856 21.2852)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default NewNoteIcon;
