type FavouriteIconProps = {
  isFavorite: boolean;
};

function FavoriteIcon(props: FavouriteIconProps) {
  const { isFavorite = false } = props;
  return (
    <div>
      {isFavorite ? (
        <svg
          width="30"
          height="30"
          viewBox="0 0 46 46"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_dd_12682_36717)">
            <circle cx="23.1807" cy="21.9999" r="19.2" fill="white" />
            <circle
              cx="23.1807"
              cy="21.9999"
              r="18.95"
              stroke="#DEDEDE"
              strokeWidth="0.5"
            />
          </g>
          <path
            d="M29.9466 16.4672C29.5209 16.0414 29.0156 15.7036 28.4594 15.4731C27.9031 15.2426 27.307 15.124 26.7049 15.124C26.1028 15.124 25.5066 15.2426 24.9504 15.4731C24.3942 15.7036 23.8889 16.0414 23.4632 16.4672L22.5799 17.3505L21.6966 16.4672C20.8368 15.6075 19.6708 15.1245 18.4549 15.1245C17.239 15.1245 16.073 15.6075 15.2132 16.4672C14.3535 17.327 13.8705 18.493 13.8705 19.7089C13.8705 20.9247 14.3535 22.0908 15.2132 22.9505L16.0966 23.8339L22.5799 30.3172L29.0632 23.8339L29.9466 22.9505C30.3724 22.5249 30.7102 22.0196 30.9407 21.4633C31.1711 20.9071 31.2897 20.311 31.2897 19.7089C31.2897 19.1068 31.1711 18.5106 30.9407 17.9544C30.7102 17.3982 30.3724 16.8928 29.9466 16.4672Z"
            fill="#FF352D"
          />
          <defs>
            <filter
              id="filter0_dd_12682_36717"
              x="0.980713"
              y="0.799927"
              width="44.4"
              height="44.4"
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
                radius="1"
                operator="erode"
                in="SourceAlpha"
                result="effect1_dropShadow_12682_36717"
              />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="1" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_12682_36717"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="1.5" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_12682_36717"
                result="effect2_dropShadow_12682_36717"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_12682_36717"
                result="shape"
              />
            </filter>
          </defs>
        </svg>
      ) : (
        <svg
          width="30"
          height="30"
          viewBox="0 0 30 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_dd_2862_9928)">
            <circle cx="15.1084" cy="14" r="11.52" fill="white" />
            <circle
              cx="15.1084"
              cy="14"
              r="11.3325"
              stroke="#F0F0F0"
              strokeWidth="0.375"
            />
          </g>
          <g clipPath="url(#clip0_2862_9928)">
            <path
              d="M19.168 10.6804C18.9126 10.4249 18.6094 10.2222 18.2757 10.084C17.9419 9.94569 17.5842 9.87451 17.223 9.87451C16.8617 9.87451 16.504 9.94569 16.1703 10.084C15.8366 10.2222 15.5334 10.4249 15.278 10.6804L14.748 11.2104L14.218 10.6804C13.7021 10.1646 13.0025 9.87478 12.273 9.87478C11.5435 9.87478 10.8438 10.1646 10.328 10.6804C9.81214 11.1963 9.52234 11.8959 9.52234 12.6254C9.52234 13.3549 9.81214 14.0546 10.328 14.5704L10.858 15.1004L14.748 18.9904L18.638 15.1004L19.168 14.5704C19.4235 14.315 19.6262 14.0118 19.7644 13.6781C19.9027 13.3444 19.9739 12.9867 19.9739 12.6254C19.9739 12.2642 19.9027 11.9065 19.7644 11.5727C19.6262 11.239 19.4235 10.9358 19.168 10.6804Z"
              stroke="#606060"
              strokeWidth="0.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <filter
              id="filter0_dd_2862_9928"
              x="0.588379"
              y="0.47998"
              width="29.04"
              height="29.04"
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
                radius="1"
                operator="erode"
                in="SourceAlpha"
                result="effect1_dropShadow_2862_9928"
              />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="1" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_2862_9928"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="1" />
              <feGaussianBlur stdDeviation="1.5" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_2862_9928"
                result="effect2_dropShadow_2862_9928"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_2862_9928"
                result="shape"
              />
            </filter>
            <clipPath id="clip0_2862_9928">
              <rect
                width="12"
                height="12"
                fill="white"
                transform="translate(8.74768 8.375)"
              />
            </clipPath>
          </defs>
        </svg>
      )}
    </div>
  );
}

export default FavoriteIcon;
