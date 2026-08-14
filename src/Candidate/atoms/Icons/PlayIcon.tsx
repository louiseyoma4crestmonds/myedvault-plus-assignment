function PlayIcon(props: { device: string }) {
  const { device = "mobile" } = props;
  return (
    <div>
      {/*
      <svg
        width={device === "mobile" ? 32 : 40}
        height={device === "mobile" ? 32 : 40}
        viewBox="0 0 41 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="0.291667"
          y="0.791667"
          width="40.4167"
          height="40.4167"
          rx="20.2083"
          fill="black"
          // style="mix-blend-mode:soft-light"
        />
        <rect
          x="0.291667"
          y="0.791667"
          width="40.4167"
          height="40.4167"
          rx="20.2083"
          stroke="white"
          strokeWidth="0.416667"
        />
        <path
          d="M13.8333 21.0001V18.0334C13.8333 14.3501 16.4416 12.8417 19.6333 14.6834L22.2083 16.1667L24.7833 17.6501C27.975 19.4917 27.975 22.5084 24.7833 24.3501L22.2083 25.8334L19.6333 27.3167C16.4416 29.1584 13.8333 27.6501 13.8333 23.9667V21.0001Z"
          stroke="white"
          strokeWidth="1.66667"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      */}
      <div className="w-10 h-10 flex place-content-center border border-2 border-white rounded-full bg-black opacity-25">
        <div className="self-center">
          <svg
            width={device === "mobile" ? 20 : 20}
            height={device === "mobile" ? 20 : 20}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.33331 9.99995V7.03329C3.33331 3.34995 5.94165 1.84162 9.13331 3.68329L11.7083 5.16662L14.2833 6.64995C17.475 8.49162 17.475 11.5083 14.2833 13.35L11.7083 14.8333L9.13331 16.3166C5.94165 18.1583 3.33331 16.65 3.33331 12.9666V9.99995Z"
              stroke="white"
              strokeWidth="1.66667"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default PlayIcon;
