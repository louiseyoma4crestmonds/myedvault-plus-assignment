function ExperienceLevelIcon(props: { experience: string }) {
  const { experience } = props;
  return (
    <div className="flex gap-x-2 text-xs">
      <div>
        <svg
          width="17"
          height="16"
          viewBox="0 0 17 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.17334 1.94663L13.1067 3.6933C14.24 4.1933 14.24 5.01996 13.1067 5.51996L9.17334 7.26663C8.72667 7.46663 7.99334 7.46663 7.54667 7.26663L3.61334 5.51996C2.48 5.01996 2.48 4.1933 3.61334 3.6933L7.54667 1.94663C7.99334 1.74663 8.72667 1.74663 9.17334 1.94663Z"
            stroke="#979797"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 7.33325C2.5 7.89325 2.92 8.53992 3.43333 8.76659L7.96 10.7799C8.30667 10.9333 8.7 10.9333 9.04 10.7799L13.5667 8.76659C14.08 8.53992 14.5 7.89325 14.5 7.33325"
            stroke="#979797"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 10.6667C2.5 11.2867 2.86667 11.8467 3.43333 12.1001L7.96 14.1134C8.30667 14.2667 8.7 14.2667 9.04 14.1134L13.5667 12.1001C14.1333 11.8467 14.5 11.2867 14.5 10.6667"
            stroke="#979797"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>{experience}</div>
    </div>
  );
}

export default ExperienceLevelIcon;
