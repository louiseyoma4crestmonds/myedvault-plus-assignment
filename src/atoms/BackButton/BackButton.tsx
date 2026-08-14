import Router from "next/router";

function BackButton(): JSX.Element {
  const handleOnClick = () => {
    Router.back();
  };

  return (
    <div
      onClick={handleOnClick}
      role="button"
      onKeyDown={handleOnClick}
      tabIndex={0}
    >
      <div className="w-1/12 flex  gap-x-3 cursor-pointer">
        <div className="self-center ">
          <svg
            width="21"
            height="22"
            viewBox="0 0 21 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.125 17.9298L7.41999 12.2248C6.74624 11.5511 6.74624 10.4486 7.41999 9.77483L13.125 4.06982"
              stroke="#FF7F58"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="self-center text-xl font-medium phone:text-xs text-primaryOne500">
          Back
        </div>
      </div>
    </div>
  );
}
export default BackButton;
