function Flame() {
  return (
    <div>
      <svg
        width="86"
        height="88"
        viewBox="0 0 86 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_dd_13652_2832)">
          <rect
            x="15.3359"
            y="3"
            width="55"
            height="56.1818"
            rx="27.5"
            fill="#EEE7F8"
          />
          <rect
            x="16.6087"
            y="4.27273"
            width="52.4545"
            height="53.6364"
            rx="26.2273"
            stroke="white"
            strokeWidth="2.54545"
          />
          <path
            d="M27.5632 46.229H58.1087V15.6835H27.5632V46.229Z"
            fill="#262626"
          />
        </g>
        <defs>
          <filter
            id="filter0_dd_13652_2832"
            x="0.0632112"
            y="0.454545"
            width="85.5455"
            height="86.7273"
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
            <feOffset dy="5.09091" />
            <feGaussianBlur stdDeviation="3.81818" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_13652_2832"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feMorphology
              radius="3.81818"
              operator="erode"
              in="SourceAlpha"
              result="effect2_dropShadow_13652_2832"
            />
            <feOffset dy="12.7273" />
            <feGaussianBlur stdDeviation="9.54545" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
            />
            <feBlend
              mode="normal"
              in2="effect1_dropShadow_13652_2832"
              result="effect2_dropShadow_13652_2832"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect2_dropShadow_13652_2832"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

export default Flame;
