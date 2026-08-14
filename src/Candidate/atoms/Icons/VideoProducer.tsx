function VideoProducer(props: {
  producer: any;
  fontSize: string;
  color?: "#FC4409" | "#663AC9" | "#555555";
  textColor?: "#FC4409" | "#663AC9" | "#555555";
  bkg?: "#FCE7E5" | "";
  phoneFontSize: string;
}) {
  const {
    producer,
    fontSize = "base",
    textColor,
    phoneFontSize = "[10px]",
    bkg,
    color = "#663AC9",
  } = props;
  return (
    <div className="flex gap-x-1 ">
      <div className={`self-center rounded-full p-1  bg-[${bkg}]`}>
        <svg
          width="16"
          height="17"
          viewBox="0 0 16 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.00002 9.24719C5.88669 9.24719 4.16669 7.52719 4.16669 5.41385C4.16669 3.30052 5.88669 1.58052 8.00002 1.58052C10.1134 1.58052 11.8334 3.30052 11.8334 5.41385C11.8334 7.52719 10.1134 9.24719 8.00002 9.24719ZM8.00002 2.58052C6.44002 2.58052 5.16669 3.85385 5.16669 5.41385C5.16669 6.97385 6.44002 8.24719 8.00002 8.24719C9.56002 8.24719 10.8334 6.97385 10.8334 5.41385C10.8334 3.85385 9.56002 2.58052 8.00002 2.58052Z"
            fill={color}
          />
          <path
            d="M13.7268 15.9139C13.4534 15.9139 13.2268 15.6872 13.2268 15.4139C13.2268 13.1139 10.8801 11.2472 8.0001 11.2472C5.1201 11.2472 2.77344 13.1139 2.77344 15.4139C2.77344 15.6872 2.54677 15.9139 2.27344 15.9139C2.0001 15.9139 1.77344 15.6872 1.77344 15.4139C1.77344 12.5672 4.56677 10.2472 8.0001 10.2472C11.4334 10.2472 14.2268 12.5672 14.2268 15.4139C14.2268 15.6872 14.0001 15.9139 13.7268 15.9139Z"
            fill={color}
          />
        </svg>
      </div>
      <div
        className={`text-${fontSize} phone:text-${phoneFontSize} capitalize font-light  text-[${textColor}] self-center`}
      >
        {producer}
      </div>
    </div>
  );
}

export default VideoProducer;
