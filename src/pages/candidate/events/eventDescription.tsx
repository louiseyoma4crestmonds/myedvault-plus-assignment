import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Router, { useRouter } from "next/router";
import Moment from "react-moment";
import Image from "next/image";
import { getSessionDetails } from "src/pages/api/user";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import Banner from "src/Candidate/molecules/Banner";
import Button from "src/Candidate/atoms/Button";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import Modal from "src/Candidate/molecules/Modal";
import useClickOutside from "src/SharedComponents/hooks/useClickOutside";
import CloseButton from "@/admin/atoms/CloseButton";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Backdrop from "@/sharedComponents/atoms/Backdrop";
// import CrestAgileInput from "src/Candidate/molecules/CrestAgileInput";
import CountDownTimer from "src/Candidate/organisms/CountDownTimer.tsx/CountDownTimer";
import DateIcon from "src/Candidate/atoms/Icons/DateIcon";
import TimeIcon from "src/Candidate/atoms/Icons/TimeIcon";
import EventTypeIcon from "src/Candidate/atoms/Icons/EventTypeIcon";
import EventLocationIcon from "src/Candidate/atoms/Icons/EventLocation";
import {
  getEventDetails,
  makeReservation,
  getCountries,
} from "../../api/events/candidate";
import { LoginProps } from "../../../services/dataTypeDefinition.type";
import boxedRightTick from "../../../../public/images/tick-square.svg";

function EventDescription(props: LoginProps): JSX.Element {
  const router = useRouter();
  const { data: session } = useSession();
  const [token, setToken] = useState<string>("");
  const { status } = useSession();
  const userEmail = session?.user.user.token.token.email;
  const [videoModal, setVideoModal] = useState(false);
  const { userData } = props;

  // Registration Modal
  const [openRegistrationModal, setOpenRegistrationModal] =
    useState<boolean>(false);
  const [registrationSuccessful, setRegistrationSuccessful] =
    useState<boolean>(false);

  const [appEvent, setAppEvent] = useState<any>();
  const regModalRef = useClickOutside(() => setOpenRegistrationModal(false));

  // Form Data..
  const [country, setCountry] = useState<string>();
  const [countryCode, setCountryCode] = useState<any>(44);
  const countries: any[] = [];
  const [crestCountries, setCrestCountries] = useState<any[]>([]);
  const [phoneNumber, setPhoneNumber] = useState<string>();

  useEffect(() => {
    if (token === "") {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
      console.log(phoneNumber);
    }
  }, [status]);

  useEffect(() => {
    if (crestCountries?.length < 1) {
      getCountries().then((res) => {
        //  console.log("count", res);
        setCrestCountries(res.data);
      });
    }
  });

  useEffect(() => {
    if (countries.length < 1) {
      for (let i = 0; i < crestCountries.length; i += 1) {
        countries.push(crestCountries[i].country);
      }
    }
  });

  useEffect(() => {
    for (let i = 0; i < crestCountries.length; i += 1) {
      console.log(
        "countries in question: ",
        country,
        crestCountries[i].country
      );
      if (crestCountries[i].country === country) {
        // console.log("countries in question: ", country, crestCountries[i].country)
        setCountryCode(crestCountries[i].phone_code);
      }
      // console.log("countries in question prime: ", country, crestCountries[i].country)
    }
  }, [country]);

  useEffect(() => {
    if (appEvent === undefined) {
      try {
        if (token !== "") {
          getEventDetails(router.query.eventId, token).then((response: any) => {
            //  console.log("app event: ", response);
            setAppEvent(response?.data?.data[0]);
          });
        }
      } catch (error) {
        //
      }
    }
  });

  useEffect(() => {
    if (router.query.register === "true") {
      setOpenRegistrationModal(true);
    }
  }, []);

  const handleSubmit = async (event: any) => {
    event.preventDefault();

    if (token !== "") {
      makeReservation(router.query.eventId, token).then((response: any) => {
        try {
          //  console.log("great man:", response);
          if (response.data.code === 201) {
            setRegistrationSuccessful(true);
            setOpenRegistrationModal(false);
            setTimeout(() => {
              setRegistrationSuccessful(false);
              router.replace({
                pathname: "/candidate/events/eventDescription",
                query: { eventId: router.query.eventId, reserved: true },
              });
            }, 1000);
          }
        } catch (error) {
          console.log(error);
        }
      });
    }
  };

  return (
    <AppLayout
      userData={userData}
      pageTitle="Event Details"
      title="Event Description"
    >
      <div className="space-y-6 h-screen phone:h-full overflow-scroll no-scrollbar">
        {openRegistrationModal ? <Backdrop /> : ""}
        <Banner
          searchActivated={() => {}}
          bannerTitle="Event"
          transferFoundSearchResults={() => {}}
          usersGroup={"premium"}
          hideSearchBox
          hideBackButton={false}
          searchBoxPlaceholder="Search for an event"
          searchBoxEndpointUrl="/video-library/search-video/title"
        />
        <div className="w-full pb-12 bg-crest-white rounded rounded-t phone:hidden ">
          <div
            style={{
              backgroundImage:
                "url(" +
                "https://crestlearn-profile-photos.s3.eu-west-2.amazonaws.com/media/uploads/eventDetailsBannerCover.PNG" +
                ")",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPositionX: "center",
              height: "388px",
            }}
            className="w-full h-[388px] rounded-t bg-event-details-banner flex  place-content-center"
          >
            <div className="text-center pt-[100px] space-y-4">
              <div className="phone:hidden text-white font-bold text-3xl">
                {appEvent ? appEvent.name : ""}
              </div>
              <div className="phone:hidden font-medium text-base text-white flex place-content-center gap-x-1">
                <div>
                  <Moment format="dddd, MMMM DD YYYY">
                    {appEvent
                      ? appEvent.event_date
                      : "2024-07-25T17:55:04+01:00"}
                  </Moment>
                </div>

                <div className="w-[3px] h-[3px] bg-white rounded-full self-center" />
                <div>
                  <Moment format="hh:mm A ">
                    {appEvent
                      ? appEvent.event_date
                      : "2024-07-25T17:55:04+01:00"}
                  </Moment>
                </div>
                <div>UTC Time</div>
              </div>
              <div className="w-full flex place-content-center text-white">
                {appEvent?.mode === "live" ? (
                  <div className="h-[25px] px-2 relative inset-y-2/4 rounded bg-green100 text-green800">
                    This event is now live
                  </div>
                ) : appEvent?.mode === "closed" ? (
                  <div className="h-[25px] px-2 relative inset-y-2/4 rounded bg-[#FDE8E8] text-[#9B1C1C]">
                    Event closed
                  </div>
                ) : (
                  <CountDownTimer
                    targetDate={
                      appEvent
                        ? appEvent.event_date
                        : "2024-07-25T17:55:04+01:00"
                    }
                  />
                )}
              </div>
              {router?.query?.reserved === "true" &&
              appEvent?.mode !== "closed" ? (
                <div className="h-[25px] px-2  rounded bg-green100 text-green800 text-center">
                  You have booked a seat for this event
                </div>
              ) : (
                <div className="phone:hidden inline-block">
                  <Button
                    variant="primaryPrimaryTwo500"
                    width="large"
                    onClick={() => {
                      if (token !== "") {
                        if (appEvent?.mode === "live") {
                          window.open(appEvent.meeting_link);
                        }

                        if (
                          appEvent.mode !== "closed" &&
                          appEvent.mode !== "live"
                        ) {
                          setOpenRegistrationModal(true);
                        }
                      }
                    }}
                  >
                    <ButtonText>
                      {appEvent?.mode === "live"
                        ? "Join Event"
                        : appEvent?.mode === "closed"
                        ? "Closed Event"
                        : "Register for Event"}
                    </ButtonText>
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="px-[70px] mt-[40px] space-y-8 ">
            <div className="p-[24px] border border-black100 h-auto bg-white100 rounded font-normal font-base text-black600">
              <div className="font-medium text-xl text-black800">
                Event description & details
              </div>
              <div className="mt-3">{appEvent ? appEvent.description : ""}</div>

              <div className="bg-white rounded-lg p-4 flex gap-x-8 mt-6">
                <div className="flex gap-x-2">
                  <div>
                    <DateIcon />
                  </div>
                  <div>
                    <Moment format="dddd, MMMM DD YYYY ">
                      {appEvent
                        ? appEvent.event_date
                        : "2024-07-25T17:55:04+01:00"}
                    </Moment>
                  </div>
                </div>
                <div className="flex gap-x-2">
                  <div>
                    <TimeIcon />
                  </div>
                  <div>
                    <Moment format="hh:mm A">
                      {appEvent
                        ? appEvent.event_date
                        : "2024-07-25T17:55:04+01:00"}
                    </Moment>{" "}
                    -{" "}
                    <Moment format="hh:mm A">
                      {appEvent
                        ? appEvent.event_end_date
                        : "2024-07-25T17:55:04+01:00"}
                    </Moment>{" "}
                    (UTC Time)
                  </div>
                </div>
                <div className="flex gap-x-2">
                  <div>
                    <EventTypeIcon />
                  </div>
                  <div>{appEvent ? appEvent.event_type : ""}</div>
                </div>
                <div className="flex gap-x-2">
                  <div>
                    <EventLocationIcon />
                  </div>
                  <div>{appEvent ? appEvent.location : ""}</div>
                </div>
              </div>
            </div>
            <div
              className={
                appEvent?.host.name === "default"
                  ? "hidden"
                  : "p-[24px] border border-black100 h-auto space-y-6 bg-white100 rounded font-normal font-base text-black600"
              }
            >
              <div className="font-medium text-xl text-black800">
                About the Speaker
              </div>
              <div className="flex gap-x-4">
                <div
                  className="h-[188px] w-[162px] border rounded self-center"
                  style={{
                    backgroundImage: `url(${appEvent?.host.photo})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPositionX: "center",
                  }}
                />

                <div className="w-10/12 self-center">
                  <div className="font-medium text-black800">
                    {appEvent ? appEvent.host.name : ""} -{" "}
                    <span className="font-normal italic">
                      {appEvent ? appEvent.host.decor : ""}
                    </span>{" "}
                  </div>
                  <div>{appEvent ? appEvent.host.bio : ""}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={registrationSuccessful}
        onClose={() => {
          setRegistrationSuccessful(false);
        }}
      >
        <div className="w-[456px] text-center py-16">
          <div>
            <Image src={boxedRightTick} />
          </div>
          <div>Registration Successful</div>
        </div>
      </Modal>
      <div className="w-1/4">
        <Modal
          isOpen={videoModal}
          onClose={() => {
            setVideoModal(false);
          }}
        >
          <div className="w-[551px] phone:w-[300px] space-y-8 py-[62px] phone:py-[16px]">
            <div className="text-center space-y-4">
              <div className="flex gap-x-2 w-full place-content-center">
                <div className="self-center text-3xl font-bold">
                  Premium feature
                </div>
                <div className="self-center">
                  <svg
                    width="24"
                    height="23"
                    viewBox="0 0 24 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 0.5L14.6942 8.7918H23.4127L16.3593 13.9164L19.0534 22.2082L12 17.0836L4.94658 22.2082L7.64074 13.9164L0.587322 8.7918H9.30583L12 0.5Z"
                      fill="#262626"
                    />
                  </svg>
                </div>
              </div>
              <div className="">
                Upgrade to Premium for unlimited access to exclusive courses,
                personalized feedback, and more. Take your learning to the next
                level and upgrade now to unlock your full potential.
              </div>
            </div>
            {/* Desktop View */}
            <div className="flex gap-x-4 place-content-center phone:hidden">
              <div>
                <Button
                  width="large"
                  onClick={() => {
                    setVideoModal(false);
                  }}
                >
                  <ButtonText>Cancel</ButtonText>
                </Button>
              </div>
              <div>
                <Button
                  width="large"
                  variant="secondaryPrimaryTwo500"
                  onClick={() => {
                    Router.push({ pathname: "/upgrade" });
                  }}
                >
                  <ButtonText>Upgrade to Premium</ButtonText>
                </Button>
              </div>
            </div>
            {/* Mobile View */}
            <div className="flex flex-col  gap-y-4 place-content-center laptop:hidden desktop:hidden tablet:hidden plasma:hidden">
              <div>
                <Button
                  width="full"
                  variant="secondaryPrimaryTwo500"
                  onClick={() => {
                    Router.push({ pathname: "/upgrade" });
                  }}
                >
                  <ButtonText>Upgrade to Premium</ButtonText>
                </Button>
              </div>
              <div>
                <Button
                  width="full"
                  onClick={() => {
                    setVideoModal(false);
                  }}
                >
                  <ButtonText>Cancel</ButtonText>
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      </div>

      {/* Feedback Modal */}

      {openRegistrationModal ? (
        <div
          ref={regModalRef}
          className="w-[60%] h-[80%] phone:w-[92%] absolute top-[40px] left-[15px] "
        >
          <div className="inset-50 z-50 space-y-6 w-auto laptop:w-full bg-white border rounded-lg h-full  laptop:h-[80%] overflow-y-scroll no-scrollbar  p-4 absolute top-[100px] laptop:top-[90px]  laptop:left-[40%]  ">
            <div className="w-full flex font-bold justify-between border-b  py-2">
              <div className="text-white">.</div>
              <div>
                <CloseButton
                  onclick={() => {
                    setOpenRegistrationModal(false);
                  }}
                />
              </div>
            </div>
            <div className="w-full">
              <form onSubmit={handleSubmit}>
                <div className="w-full pb-12 rounded rounded-t space-y-8 mt-12">
                  <div className="w-full space-y-4">
                    <div className="w-full">
                      <CrestAgileInput
                        variant="email"
                        label="Email Address"
                        width="full"
                        height="small"
                        value={userEmail}
                        placeholder={userEmail}
                        getInputedValue={() => {}}
                      />
                    </div>

                    <div className="w-full flex gap-x-3">
                      <div className="w-full">
                        <CrestAgileInput
                          variant="text"
                          label="First Name"
                          width="full"
                          height="small"
                          value={userData?.data[0].user.first_name}
                          placeholder={userData?.data[0].user.first_name}
                          getInputedValue={() => {}}
                        />
                      </div>
                      <div className="w-full">
                        <CrestAgileInput
                          variant="text"
                          label="Last Name"
                          width="full"
                          height="small"
                          value={userData?.data[0].user.last_name}
                          placeholder={userData?.data[0].user.last_name}
                          getInputedValue={() => {}}
                        />
                      </div>
                    </div>

                    <div className="w-full flex gap-x-3">
                      <div className="w-full">
                        <CrestAgileInput
                          id="enrollment_country"
                          label="Country"
                          required
                          showSearch
                          placeholder="Select Country"
                          width="full"
                          height="small"
                          variant="select"
                          value={country}
                          selectOptions={countries}
                          getInputedValue={setCountry}
                        />
                      </div>
                      <div className="w-full">
                        <CrestAgileInput
                          variant="phone"
                          height="small"
                          label="Phone Number"
                          countryCode={
                            countryCode !== undefined ? countryCode : "44"
                          }
                          width="full"
                          required
                          getInputedValue={setPhoneNumber}
                        />
                      </div>
                    </div>
                  </div>
                  {/*
                    <div>
                      <div className="font-medium text-base">
                        Notifications Permission
                      </div>
                      <div className="text-black600">
                        CrestAgile will use the information you provide on this
                        form to be in touch with you and to provide updates and
                        marketing. We will not share or sell your personal
                        information. You can unsubscribe anytime by clicking the
                        unsubscribe link in the footer of our emails, or by
                        replying to our emails and asking to be unsubscribed.
                        For more information, please read our privacy policy.
                      </div>
                    </div>
                    <div
                      className="flex gap-x-2 text-sm text-black800"
                      onClick={() => {
                        setEmailConsent(!emailConsent);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={() => {
                        setEmailConsent(!emailConsent);
                      }}
                    >
                      <CheckBox
                        checked={emailConsent}
                        state="default"
                        getCheckedElement={() => {}}
                      />
                      <div className="self-center">
                        I consent to receiving e-mails from CrestAgile
                      </div>
                    </div>
                    */}
                  <div className="w-full flex flex-row-reverse gap-x-4">
                    <div>
                      <button type="submit">
                        <Button
                          type="submit"
                          variant="secondaryPrimaryTwo500"
                          width="large"
                        >
                          <ButtonText>Register</ButtonText>
                        </Button>
                      </button>
                    </div>
                    <div>
                      <Button
                        variant="secondaryRed500"
                        width="large"
                        onClick={() => {
                          setOpenRegistrationModal(false);
                        }}
                      >
                        <ButtonText>Cancel</ButtonText>
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : null}

      {/* End Feedback Modal */}

      {/* Mobile View. */}
      <div className="w-full bg-white pb-12 rounded rounded-t text-black800 font-normal tablet:hidden laptop:hidden desktop:hidden plasma:hidden">
        <div
          style={{
            backgroundImage:
              "url(" +
              "https://crestlearn-profile-photos.s3.eu-west-2.amazonaws.com/media/uploads/eventDetailsBannerCover.PNG" +
              ")",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPositionX: "center",
            height: "200px",
          }}
          className="w-full h-[172px] rounded-t bg-event-details-banner flex  place-content-center pt-8"
        >
          {appEvent?.mode === "live" ? (
            <div className="h-[25px] px-2 relative inset-y-2/4 rounded text-center bg-green100 text-green800">
              This event is now live
            </div>
          ) : appEvent?.mode === "closed" ? (
            <div className="h-[25px] px-2 relative inset-y-2/4 rounded bg-[#FDE8E8] text-center text-[#9B1C1C]">
              Event closed
            </div>
          ) : (
            <div>
              <CountDownTimer
                targetDate={
                  appEvent ? appEvent.event_date : "2024-07-25T17:55:04+01:00"
                }
              />
              {router?.query?.reserved === "true" &&
              appEvent?.mode !== "closed" ? (
                <div className="mt-16 px-2  rounded text-center bg-green100 text-green800">
                  You have booked a seat for this event
                </div>
              ) : (
                <div />
              )}
            </div>
          )}
        </div>

        <div className="space-y-6 px-0 phone:px-2">
          <div className="mt-3">
            <div className="font-normal text-sm">
              <Moment format="dddd, MMMM DD YYYY">
                {appEvent ? appEvent.event_date : ""}
              </Moment>
            </div>
            <div className="font-bold text-lg">
              {appEvent ? appEvent.name : ""} - with{" "}
              {appEvent ? appEvent.host.name : ""}
            </div>
          </div>
          <div>
            <div className="font-medium text-base">Event Description</div>
            <div className="text-black600">
              {appEvent ? appEvent.description : ""}
            </div>
          </div>
          <div>
            <div className="text-base font-medium">Details</div>
            <div className="space-y-2">
              <div>
                Date:{" "}
                <Moment format="dddd, MMMM DD YYYY">
                  {appEvent ? appEvent.event_date : "2024-07-25T17:55:04+01:00"}
                </Moment>
              </div>
              <div>
                Time:{" "}
                <Moment format="hh:mm A">
                  {appEvent ? appEvent.event_date : "2024-07-25T17:55:04+01:00"}
                </Moment>{" "}
                -{" "}
                <Moment format="hh:mm A">
                  {appEvent
                    ? appEvent.event_end_date
                    : "2024-07-25T17:55:04+01:00"}
                </Moment>{" "}
                (UTC Time)
              </div>
              <div>Event Type: {appEvent ? appEvent.event_type : ""}</div>
              <div>Location: {appEvent ? appEvent.location : ""}</div>
            </div>
          </div>
        </div>
        <div className={appEvent?.host.name === "default" ? "hidden" : "mt-8"}>
          <div className="font-bold text-lg w-full text-center">
            About the Speaker
          </div>
          <div className="w-full flex place-content-center mt-[31px] ">
            <div
              className="w-[152px] h-[162px] rounded-full border"
              style={{
                backgroundImage: `url(${appEvent?.host.photo})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPositionX: "center",
              }}
            />
          </div>
          <div className="text-center text-lg mt-3">
            <div className="font-normal">
              {appEvent ? appEvent.host.name : ""}
            </div>
            <div className="font-light">
              {appEvent ? appEvent.host.decor : ""}
            </div>
          </div>

          <div className="text-black600 mt-8 pb-3 px-2">
            {appEvent ? appEvent.host.bio : ""}
          </div>
        </div>
        {router.query.reserved === "true" ? (
          ""
        ) : (
          <div className="w-full left-0 fixed bottom-0 p-4 bg-white shadow-md">
            <div>
              <Button
                variant={
                  appEvent?.mode === "closed"
                    ? "primaryOrange500"
                    : "primaryPrimaryTwo500"
                }
                width="full"
                onClick={() => {
                  if (token !== "") {
                    if (appEvent?.mode === "live") {
                      window.open(appEvent.meeting_link);
                    }

                    if (
                      appEvent?.mode === "undefined" ||
                      appEvent?.mode === "just-added"
                    ) {
                      router.replace({
                        pathname: "/candidate/events/register",
                        query: {
                          eventId: router.query.eventId,
                          reserved: router.query.reserved,
                        },
                      });
                    }
                  }
                }}
              >
                {appEvent?.mode === "live" ? (
                  <ButtonText>Join Event</ButtonText>
                ) : appEvent?.mode === "closed" ? (
                  <ButtonText>Event Closed</ButtonText>
                ) : (
                  <ButtonText>Register for Event</ButtonText>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default EventDescription;
