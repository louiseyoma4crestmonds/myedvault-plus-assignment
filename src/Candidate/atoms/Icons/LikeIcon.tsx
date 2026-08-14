function LikeIcon(props: { likes: string }) {
  return (
    <div className="flex gap-x-0.5 text-white600 font-light text-xs">
      <div className="self-center">
        <svg
          width="17"
          height="16"
          viewBox="0 0 17 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.48669 12.2334L7.55336 13.8334C7.82003 14.1001 8.42003 14.2334 8.82003 14.2334H11.3534C12.1534 14.2334 13.02 13.6334 13.22 12.8334L14.82 7.96673C15.1534 7.03339 14.5534 6.23339 13.5534 6.23339H10.8867C10.4867 6.23339 10.1534 5.90006 10.22 5.43339L10.5534 3.30006C10.6867 2.70006 10.2867 2.03339 9.68669 1.83339C9.15336 1.63339 8.48669 1.90006 8.22003 2.30006L5.48669 6.36673"
            stroke="#979797"
            strokeWidth="0.8"
            strokeMiterlimit="10"
          />
          <path
            d="M2.08667 12.2333V5.70002C2.08667 4.76668 2.48667 4.43335 3.42 4.43335H4.08667C5.02 4.43335 5.42 4.76668 5.42 5.70002V12.2333C5.42 13.1667 5.02 13.5 4.08667 13.5H3.42C2.48667 13.5 2.08667 13.1667 2.08667 12.2333Z"
            stroke="#979797"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="self-center">{props.likes}</div>
    </div>
  );
}

export default LikeIcon;
