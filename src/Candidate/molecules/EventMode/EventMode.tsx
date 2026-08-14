import { EventModeProps } from "./EventMode.types";

function EventMode(props: EventModeProps) {
  const { id, mode = "undefined" } = props;

  if (mode === "live") {
    return (
      <div
        id={id}
        className="w-2/4 bg-green50 text-green500 rounded-full border border-green500 text-center py-1 px-2 flex gap-x-0.5 "
      >
        <div className="self-center">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.98226 1.16669C3.76226 1.16669 1.14893 3.78002 1.14893 7.00002C1.14893 10.22 3.76226 12.8334 6.98226 12.8334C10.2023 12.8334 12.8156 10.22 12.8156 7.00002C12.8156 3.78002 10.2081 1.16669 6.98226 1.16669ZM6.99976 9.46752C5.63476 9.46752 4.53226 8.36502 4.53226 7.00002C4.53226 5.63502 5.63476 4.53252 6.99976 4.53252C8.36476 4.53252 9.46726 5.63502 9.46726 7.00002C9.46726 8.36502 8.36476 9.46752 6.99976 9.46752Z"
              fill="#05AA4B"
            />
          </svg>
        </div>
        <div className="self-center font-normal">Now Live</div>
      </div>
    );
  }

  if (mode === "just-added") {
    return (
      <div
        id={id}
        className="w-2/4 bg-blue50 text-blue500 border border-blue500 rounded-full text-center py-1 px-2 "
      >
        <div className="self-center font-normal">Just added</div>
      </div>
    );
  }

  if (mode === "closed") {
    return (
      <div id={id} className="w-2/4 ">
        <div className="text-black800 text-center rounded-full border bg-white100 border border-black800 py-1 px-2">
          Closed
        </div>
      </div>
    );
  }

  if (mode === "undefined") {
    return (
      <div id={id} className="w-2/4 ">
        <div className="text-primaryOne500 text-center rounded-full border bg-primaryOne50 border border-primaryOne500 py-1 px-2">
          Upcomming
        </div>
      </div>
    );
  }
  return <div id={id} />;
}

export default EventMode;
