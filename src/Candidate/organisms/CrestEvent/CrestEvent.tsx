import Moment from "react-moment";
import Router from "next/router";
import VideoProducer from "src/Candidate/atoms/Icons/VideoProducer";
import Button from "src/Candidate/atoms/Button";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import BookMarker from "src/Candidate/atoms/Icons/BookMarker";
import EventMode from "src/Candidate/molecules/EventMode";
import CalendarIcon from "src/Candidate/atoms/Icons/Calendar";
import DateIcon from "src/Candidate/atoms/Icons/DateIcon";
import TimeIcon from "src/Candidate/atoms/Icons/TimeIcon";
import { CrestEventProps } from "./CrestEvent.types";

function CrestEvent(props: CrestEventProps) {
  const {
    id,
    mode = undefined,
    name,
    hostName,
    eventDate,
    saved,
    token,
    reserved,
    meetingLink,
    thumbnailLink,
  } = props;

  return (
    <div id={id} className="w-full h-auto border rounded-lg">
      <div
        style={{
          backgroundImage: `url(${thumbnailLink})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPositionX: "center",
          height: "188px",
        }}
        className="h-[138px] rounded-t-lg p-2"
      >
        {thumbnailLink === "undefined" ? (
          <div className="w-full bg-[rgba(237,238,252,0.4)] h-full p-2 rounded">
            <div className="w-full flex flex-row-reverse">
              <BookMarker marked={saved} eventId={id} token={token} />
            </div>
            <div
              role="button"
              tabIndex={0}
              onKeyDown={() => {
                Router.push({
                  pathname: "/candidate/events/eventDescription",
                  query: { eventId: id, reserved: reserved },
                });
              }}
              onClick={() => {
                Router.push({
                  pathname: "/candidate/events/eventDescription",
                  query: { eventId: id, reserved: reserved },
                });
              }}
              className="w-full flex place-content-center h-full "
            >
              <div className="mt-6">
                <CalendarIcon />
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-row-reverse">
            <div className="w-1/6 flex flex-row-reverse">
              <BookMarker marked={saved} eventId={id} token={token} />
            </div>

            <div
              className="w-5/6"
              role="button"
              tabIndex={0}
              onKeyDown={() => {
                Router.push({
                  pathname: "/candidate/events/eventDescription",
                  query: { eventId: id, reserved: reserved },
                });
              }}
              onClick={() => {
                Router.push({
                  pathname: "/candidate/events/eventDescription",
                  query: { eventId: id, reserved: reserved },
                });
              }}
            />
          </div>
        )}

        <div
          className="h-full"
          role="button"
          tabIndex={0}
          onKeyDown={() => {
            Router.push({
              pathname: "/candidate/events/eventDescription",
              query: { eventId: id, reserved: reserved },
            });
          }}
          onClick={() => {
            Router.push({
              pathname: "/candidate/events/eventDescription",
              query: { eventId: id, reserved: reserved },
            });
          }}
        />
      </div>

      <div className="px-2 py-4">
        <div className="space-y-8 ">
          <div
            className="space-y-4 text-black600"
            role="button"
            tabIndex={0}
            onKeyDown={() => {
              Router.push({
                pathname: "/candidate/events/eventDescription",
                query: { eventId: id, reserved: reserved },
              });
            }}
            onClick={() => {
              Router.push({
                pathname: "/candidate/events/eventDescription",
                query: { eventId: id, reserved: reserved },
              });
            }}
          >
            <EventMode mode={mode} />

            <div className="text-xl text-black800 phonetext-lg font-bold h-8 no-scrollbar phone:h-6 overflow-y-scroll">
              {name}
            </div>
            <div>
              <VideoProducer
                color="#FC4409"
                textColor="#555555"
                bkg="#FCE7E5"
                producer={hostName}
                fontSize="[16px]"
                phoneFontSize="[14px]"
              />{" "}
            </div>
            <div className="flex gap-x-1 text-[16px]">
              <div>
                <DateIcon />
              </div>
              <div>
                <Moment format="DD MMMM YYYY">{eventDate}</Moment>
              </div>
            </div>
            <div className="flex gap-x-1 text-[16px]">
              <div>
                <TimeIcon />
              </div>
              <div>
                <Moment format=" hh:mm A">{eventDate}</Moment> (UTC Time)
              </div>
            </div>
          </div>
          <div className="w-full phone:hidden ">
            <Button
              variant={
                mode === "live"
                  ? "secondaryGreen500"
                  : mode === "closed"
                  ? "secondaryBlackFrame"
                  : "secondaryBlue500"
              }
              width="full"
              onClick={() => {
                if (mode === "live") {
                  window.open(meetingLink);
                } else {
                  Router.push({
                    pathname: "/candidate/events/eventDescription",
                    query: { eventId: id, reserved: reserved, register: true },
                  });
                }
              }}
            >
              <ButtonText>
                {mode === "live"
                  ? "Join Event"
                  : mode === "just-added"
                  ? "Register for Event"
                  : mode === "closed"
                  ? "Event Ended"
                  : "Register for Event"}
              </ButtonText>{" "}
            </Button>
          </div>
          <div className="w-full desktop:hidden laptop:hidden plasma:hidden tablet:hidden ">
            <Button
              variant={
                mode === "live"
                  ? "secondaryGreen500"
                  : mode === "closed"
                  ? "secondaryBlackFrame"
                  : "secondaryBlue500"
              }
              width="full"
              onClick={() => {
                if (mode === "live") {
                  window.open(meetingLink);
                } else {
                  Router.push({
                    pathname: "/candidate/events/register",
                    query: { eventId: id, reserved: reserved },
                  });
                }
              }}
            >
              <ButtonText>
                {mode === "live"
                  ? "Join Event"
                  : mode === "just-added"
                  ? "Register for Event"
                  : mode === "closed"
                  ? "Event Ended"
                  : "Register for Event"}
              </ButtonText>{" "}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CrestEvent;
