import { useState, useRef } from "react";
import SavedModal from "src/Candidate/molecules/SavedModal";
import { saveEvent, unSaveEvent } from "src/pages/api/events/candidate";

function BookMarker(props: { marked: boolean; eventId: any; token: string }) {
  const { marked = false, eventId, token } = props;
  const [clicked, setClicked] = useState(false);
  const [message, setMessage] = useState("");

  const modalRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="cursor-pointer"
      onClick={() => {
        setClicked(!clicked);
        window.scrollTo({
          top: (document.documentElement.scrollHeight - window.innerHeight) / 2,
          left: (document.documentElement.scrollWidth - window.innerWidth) / 2,
          behavior: "smooth", // Optional: for smooth scrolling
        });
      }}
      onKeyDown={() => {
        setClicked(!clicked);
      }}
      role="button"
      tabIndex={0}
    >
      {marked ? (
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          onClick={() => {
            if (eventId !== undefined && token !== undefined) {
              unSaveEvent(eventId, token).then((res) => {
                setMessage(res.data.data);
              });
            }
          }}
        >
          <rect
            x="0.5"
            y="0.5"
            width="25"
            height="25"
            rx="4.5"
            fill="#F9FAFB"
          />
          <rect
            x="0.5"
            y="0.5"
            width="25"
            height="25"
            rx="4.5"
            stroke="#DEDEDE"
          />
          <path
            d="M16.4286 19.6664C16.295 19.6665 16.1656 19.612 16.0629 19.5124L13 16.5332L9.93714 19.5124C9.85368 19.5935 9.75212 19.6452 9.64438 19.6614C9.53664 19.6776 9.42718 19.6576 9.32883 19.6038C9.23048 19.55 9.14731 19.4646 9.08907 19.3576C9.03083 19.2506 8.99993 19.1265 9 18.9998V7.66679C9 7.31318 9.12041 6.97405 9.33474 6.72401C9.54906 6.47397 9.83975 6.3335 10.1429 6.3335H15.8571C16.1602 6.3335 16.4509 6.47397 16.6653 6.72401C16.8796 6.97405 17 7.31318 17 7.66679V18.9998C16.9999 19.1264 16.9689 19.2504 16.9106 19.3573C16.8524 19.4641 16.7692 19.5494 16.6709 19.6031C16.5951 19.6449 16.5124 19.6665 16.4286 19.6664Z"
            fill="#FE6133"
          />
        </svg>
      ) : (
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          onClick={() => {
            if (eventId !== undefined && token !== undefined) {
              saveEvent(eventId, token).then((res) => {
                console.log("naksssssss: ", res);
                setMessage(res.data.data);
              });
            }
          }}
        >
          <rect
            x="0.5"
            y="0.5"
            width="25"
            height="25"
            rx="4.5"
            fill="#F9FAFB"
          />
          <rect
            x="0.5"
            y="0.5"
            width="25"
            height="25"
            rx="4.5"
            stroke="#DEDEDE"
          />
          <path
            d="M16.4286 18.9996C16.295 18.9997 16.1656 18.9507 16.0629 18.861L13 16.1797L9.93714 18.861C9.85368 18.934 9.75212 18.9805 9.64438 18.9951C9.53664 19.0097 9.42718 18.9917 9.32883 18.9432C9.23048 18.8948 9.14731 18.818 9.08907 18.7217C9.03083 18.6254 8.99993 18.5137 9 18.3996V8.19996C9 7.88171 9.12041 7.5765 9.33474 7.35146C9.54906 7.12642 9.83975 7 10.1429 7H15.8571C16.1602 7 16.4509 7.12642 16.6653 7.35146C16.8796 7.5765 17 7.88171 17 8.19996V18.3996C16.9999 18.5136 16.9689 18.6252 16.9106 18.7214C16.8524 18.8176 16.7692 18.8943 16.6709 18.9426C16.5951 18.9802 16.5124 18.9997 16.4286 18.9996ZM13 14.7998C13.1336 14.7997 13.263 14.8487 13.3657 14.9384L15.8571 17.1187V8.19996H10.1429V17.1187L12.6343 14.9384C12.737 14.8487 12.8664 14.7997 13 14.7998Z"
            fill="#1F2A37"
          />
        </svg>
      )}
      <div ref={modalRef} id={`savedmodal${eventId}`} className="">
        <SavedModal showSavedModal={clicked} message={message} />
      </div>
    </div>
  );
}

export default BookMarker;
