function VideoProgress(props: {
  progress: any;
  timeRemaining: any;
  width: string;
  height: string;
}) {
  const {
    progress = 0,
    timeRemaining = 0,
    width = "210",
    height = "8",
  } = props;
  return (
    <div className="flex gap-x-1  phone:text-xs text-sm font-normal text-black500">
      <div className="self-center w-4 h-4">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.1601 1.3335H5.84011C3.33344 1.3335 3.14011 3.58683 4.49344 4.8135L11.5068 11.1868C12.8601 12.4135 12.6668 14.6668 10.1601 14.6668H5.84011C3.33344 14.6668 3.14011 12.4135 4.49344 11.1868L11.5068 4.8135C12.8601 3.58683 12.6668 1.3335 10.1601 1.3335Z"
            stroke="#C2C2C2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="self-center ">
        {(timeRemaining / 60).toFixed(1)} Mins left
      </div>
      <div className="self-center">
        <svg
          width={width}
          height={height}
          viewBox="0 0 94 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="94" height="4" rx="2" fill="#FFC8B7" />
          <rect width={progress.toString()} height="4" rx="2" fill="#FE6133" />
        </svg>
      </div>
      <div className="self-center text-primaryThree500">{progress}%</div>
    </div>
  );
}

export default VideoProgress;
