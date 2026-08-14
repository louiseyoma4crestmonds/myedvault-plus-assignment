import React from "react";

export type DeleteIconProps = {
  usage: "Modal" | "Page";
};

function Delete(props: DeleteIconProps) {
  const { usage = "Page" } = props;
  return (
    <div className="w-full text-center">
      {usage === "Modal" ? (
        <div>
          <svg
            width="97"
            height="96"
            viewBox="0 0 97 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M84.7787 20.92C78.3387 20.28 71.8987 19.8 65.4187 19.44V19.4L64.5387 14.2C63.9387 10.52 63.0587 5 53.6987 5H43.2187C33.8987 5 33.0187 10.28 32.3787 14.16L31.5387 19.28C27.8187 19.52 24.0987 19.76 20.3787 20.12L12.2187 20.92C10.5387 21.08 9.33868 22.56 9.49868 24.2C9.65868 25.84 11.0987 27.04 12.7787 26.88L20.9387 26.08C41.8987 24 63.0187 24.8 84.2187 26.92C84.3387 26.92 84.4187 26.92 84.5387 26.92C86.0587 26.92 87.3787 25.76 87.5387 24.2C87.6587 22.56 86.4587 21.08 84.7787 20.92Z"
              fill="#FF2728"
            />
            <path
              d="M77.419 32.56C76.459 31.56 75.139 31 73.779 31H23.219C21.859 31 20.499 31.56 19.579 32.56C18.659 33.56 18.139 34.92 18.219 36.32L20.699 77.36C21.139 83.44 21.699 91.04 35.659 91.04H61.339C75.299 91.04 75.859 83.48 76.299 77.36L78.779 36.36C78.859 34.92 78.339 33.56 77.419 32.56ZM55.139 71H41.819C40.179 71 38.819 69.64 38.819 68C38.819 66.36 40.179 65 41.819 65H55.139C56.779 65 58.139 66.36 58.139 68C58.139 69.64 56.779 71 55.139 71ZM58.499 55H38.499C36.859 55 35.499 53.64 35.499 52C35.499 50.36 36.859 49 38.499 49H58.499C60.139 49 61.499 50.36 61.499 52C61.499 53.64 60.139 55 58.499 55Z"
              fill="#FF2728"
            />
          </svg>
        </div>
      ) : (
        <div>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="24" height="24" rx="3" fill="#FFEBEE" />
            <path
              d="M16.5 8.98999C14.835 8.82499 13.16 8.73999 11.49 8.73999C10.5 8.73999 9.51 8.78999 8.52 8.88999L7.5 8.98999"
              stroke="#FF352D"
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10.25 8.485L10.36 7.83C10.44 7.355 10.5 7 11.345 7H12.655C13.5 7 13.565 7.375 13.64 7.835L13.75 8.485"
              stroke="#FF352D"
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15.425 10.5698L15.1 15.6048C15.045 16.3898 15 16.9998 13.605 16.9998H10.395C8.99995 16.9998 8.95495 16.3898 8.89995 15.6048L8.57495 10.5698"
              stroke="#FF352D"
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.165 14.25H12.83"
              stroke="#FF352D"
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10.75 12.25H13.25"
              stroke="#FF352D"
              strokeWidth="1.125"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
export default Delete;
