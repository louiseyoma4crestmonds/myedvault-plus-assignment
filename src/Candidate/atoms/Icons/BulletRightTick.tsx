type BulletRightTickProps = {
  color: "white" | "black";
};

function BulletRightTick(props: BulletRightTickProps) {
  const { color = "black" } = props;
  return (
    <div>
      {color === "white" ? (
        <div>
          <svg
            width="18"
            height="16"
            viewBox="0 0 18 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.9975 0.320183C12.9857 4.86691 9.24136 9.74775 6.1658 14.963C5.43028 16.3003 5.16286 16.3671 4.15993 15.0298L0.214968 9.74781C-0.453615 8.74488 0.549317 8.47746 1.6859 9.4804L5.16264 12.3554C8.57261 7.74189 11.9826 3.32898 16.6628 0.186363C16.9972 -0.0810471 17.3984 -0.0810471 16.9972 0.320126L16.9975 0.320183Z"
              fill="white"
            />
          </svg>
        </div>
      ) : (
        <div>
          <svg
            width="18"
            height="16"
            viewBox="0 0 18 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16.9975 0.320183C12.9857 4.86691 9.24136 9.74775 6.1658 14.963C5.43028 16.3003 5.16286 16.3671 4.15993 15.0298L0.214968 9.74781C-0.453615 8.74488 0.549317 8.47746 1.6859 9.4804L5.16264 12.3554C8.57261 7.74189 11.9826 3.32898 16.6628 0.186363C16.9972 -0.0810471 17.3984 -0.0810471 16.9972 0.320126L16.9975 0.320183Z"
              fill="#2B2925"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
export default BulletRightTick;
