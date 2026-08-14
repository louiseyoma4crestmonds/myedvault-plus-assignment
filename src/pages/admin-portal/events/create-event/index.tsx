import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Loading from "public/images/loading.gif";
import { getAllTenantsHost, createEvent } from "src/pages/api/events/admin";
import Button from "src/Admin/atoms/Button";
import CrestAgileInput from "src/Admin/atoms/CrestAgileInput";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
// import FileUpload from "src/Admin/organisms/FileUpload";
import NewHost from "src/Admin/organisms/NewHost";
import Navigation from "src/Admin/organisms/Navigation";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Modal from "@/sharedComponents/molecules/Modal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
// import { tawkLink } from "src/services/connection";

function CreateEvent(): JSX.Element {
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [showTrialAccountUpgradeModal, setShowTrialAccountUpgradeModal] =
    useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [saveAndAddAnother, setSaveAndAddAnother] = useState<boolean>(true);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  // Form data definitions
  const [eventTitle, setEventTitle] = useState<string>("");
  const [eventType, setEventType] = useState<string>("");
  const [eventDescription, setEventDescription] = useState<string>("");
  const [eventLocation, setEventLocation] = useState<string>("");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [eventLink, setEventLink] = useState<string>("");
  const [eventHost, setEventHost] = useState<string>("--------");
  const [eventHostId, setEventHostId] = useState<string>("");
  const [videoUpload, setVideoUpload] = useState<any>();

  console.log(setEventHost, setVideoUpload);

  useEffect(() => {
    if (
      eventTitle !== "" &&
      eventType !== "" &&
      eventDescription !== "" &&
      eventLink !== "" &&
      eventLocation !== "" &&
      eventHostId !== "" &&
      endDate !== "" &&
      startDate !== ""
    ) {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  });

  const [showCreateNewHost, setShowCreateNewHost] = useState<boolean>(false);
  const [hosts, setHosts] = useState<any>([]);

  const openHostSavedModal = () => {
    setShowSavedModal(true);
    setShowCreateNewHost(false);
    setTimeout(() => {
      setShowSavedModal(true);
      setTimeout(() => {
        setShowSavedModal(false);
      }, 1000);
    }, 100);
  };
  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  useEffect(() => {
    if (token !== "") {
      getAllTenantsHost(token, "no").then((response: any) => {
        setHosts(response?.data.data[0]);
      });
    }
  }, [token, showCreateNewHost]);

  const subNavigationItems: any = ["all-events", "hosts"];
  const breadCrumbs: any = ["Home", "Events Management", "Create Event"];

  const handleSaveEvent = async (event: any) => {
    setShowLoading(true);
    event?.preventDefault();
    await createEvent(token, {
      eventTitle,
      eventDescription,
      eventLink,
      eventLocation,
      eventType,
      startDate,
      endDate,
      startTime,
      endTime,
      eventHost,
      eventHostId,
      videoUpload,
    }).then((response: any) => {
      if (response?.data?.code === 201) {
        setShowLoading(false);
        setShowSavedModal(true);
        setTimeout(() => {
          setShowSavedModal(false);
          if (!saveAndAddAnother) {
            Router.push({ pathname: "/admin-portal/events/all-events" });
          } else {
            Router.reload();
          }
        }, 2000);
        /*
        setTimeout(() => {
          if (!saveAndAddAnother) {
            Router.push({ pathname: "/admin-portal/events/all-events" });
          } else {
            Router.reload();
          }
        }, 2000); */
      } else if (response?.data?.message === "Trial Limit Excedded") {
        setShowTrialAccountUpgradeModal(true);
      } else {
        setShowSaveFailed(true);
        setTimeout(() => {
          setShowSaveFailed(false);
        }, 3000);
      }
    });
  };

  const handleChildClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
  };

  return (
    <Navigation
      activeNavigationPaneItem={"events"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="all-events"
      breadCrumbs={breadCrumbs}
      title="Event: Create Event- Admin"
    >
      {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
      {showCreateNewHost ? (
        <div className="w-full ">
          <Backdrop>
            <div
              className="w-full h-full flex justify-center items-center cursor-default"
              onClick={() => {
                setShowCreateNewHost(false);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <div
                className="w-[800px] px-4 py-8 h-[400px]  overflow-y-scroll "
                onClick={handleChildClick}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
              >
                <NewHost
                  show={setShowCreateNewHost}
                  variant="modal"
                  created={openHostSavedModal}
                />
              </div>
            </div>
          </Backdrop>
        </div>
      ) : (
        <div className="w-full h-screen bg-white200  px-4 h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)]">
          <div className="w-full h-full ">
            <form onSubmit={handleSaveEvent}>
              <div className="py-4 font-bold text-xl">Create Event</div>
              <div className="space-y-6">
                <div className="flex bg-white rounded-lg">
                  <div className="w-full p-4 space-y-4">
                    <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                      Event Content
                    </div>
                    <div className="space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                      <CrestAgileInput
                        id="eventTitle"
                        textLimit={255}
                        label="Event Title"
                        placeholder="Event Title"
                        value={eventTitle}
                        getInputedValue={setEventTitle}
                        variant="text"
                        width="full"
                        height="small"
                      />
                      <CrestAgileInput
                        id="eventType"
                        textLimit={255}
                        label="Event Type"
                        placeholder="Event Type"
                        value={eventType}
                        getInputedValue={setEventType}
                        variant="text"
                        width="full"
                        height="small"
                      />
                      <CrestAgileInput
                        id="eventDescription"
                        textLimit={5000}
                        label="Description"
                        placeholder="Provide a brief description of the event, highlighting key activities and purpose..."
                        value={eventDescription}
                        getInputedValue={setEventDescription}
                        variant="textarea"
                        width="full"
                        height="small"
                      />

                      <CrestAgileInput
                        id="eventLocation"
                        textLimit={255}
                        label="Event Location"
                        placeholder="Zoom"
                        value={eventLocation}
                        getInputedValue={setEventLocation}
                        variant="text"
                        width="full"
                        height="small"
                      />
                      <div className="w-full flex flex-row gap-x-4 justify-between phone:gap-x-0 phone:flex-col phone:space-y-3 ">
                        <div id="eventStartDate" className="basis-full">
                          <CrestAgileInput
                            variant="date"
                            width="full"
                            value={startDate}
                            label="Start Date"
                            defaultDate={startDate || new Date().toISOString()}
                            getInputedValue={setStartDate}
                          />
                        </div>

                        <div className="basis-full">
                          <CrestAgileInput
                            id="eventStartTime"
                            variant="time"
                            value={startTime}
                            label="Start Time(UTC)"
                            width="full"
                            defaultTime={new Date(startTime)}
                            getInputedValue={setStartTime}
                          />
                        </div>
                      </div>

                      <div className="w-full flex flex-row gap-x-4 justify-between phone:gap-x-0 phone:flex-col phone:space-y-3">
                        <div className="basis-full">
                          <CrestAgileInput
                            variant="date"
                            label="End Date"
                            value={endDate}
                            width="full"
                            defaultDate={endDate}
                            getInputedValue={setEndDate}
                          />
                        </div>
                        <div className="basis-full">
                          <CrestAgileInput
                            variant="time"
                            value={endTime}
                            label="End Time(UTC)"
                            width="full"
                            defaultTime={new Date(endTime)}
                            getInputedValue={setEndTime}
                          />
                        </div>
                      </div>
                      <div className="w-full flex flex-row gap-x-4 phone:gap-x-0 phone:flex-col phone:flex-col-reverse phone:gap-y-3">
                        <div id="hostDropDown" className="basis-full">
                          <CrestAgileInput
                            id="host"
                            textLimit={255}
                            label="Host"
                            placeholder="--------"
                            value={eventHost}
                            variant="selectBox"
                            selectOptions={hosts?.map(
                              (host: any) => host.name + "-" + host.id
                            )}
                            preSelection={eventHost}
                            getInputedValue={setEventHostId}
                            height="small"
                            width="full"
                          />
                        </div>
                        <div className="basis-full">
                          <CrestAgileInput
                            id="eventLink"
                            textLimit={255}
                            label="Event Link"
                            placeholder="Meeting Link"
                            value={eventLink}
                            getInputedValue={setEventLink}
                            variant="text"
                            height="small"
                            width="full"
                          />
                        </div>
                      </div>
                      <div>
                        <Button
                          id="createNewHostButton"
                          variant="secondaryPrimaryTwo500"
                          onClick={() => {
                            setShowCreateNewHost(true);
                          }}
                        >
                          <div className="flex gap-x-1.5">
                            <div>+</div>
                            <div>Add New Host</div>
                          </div>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex bg-white  h-auto rounded-lg">
                  {/*
                  <div className="w-full p-4 space-y-4">
                    <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                      Recorded Event
                    </div>
                    <FileUpload
                      type="video"
                      mkv
                      mp4
                      webp
                      maximumFileSize="200MB"
                      uploadFile={setVideoUpload}
                    />
                  </div>
                  */}
                </div>
              </div>
              <div className="w-full mt-6 pb-8 space-y-2 hidden phone:inline-block flex  phone:flex-col pb-32">
                <div
                  className={
                    showSaveButton
                      ? "self-center space-y-2"
                      : "self-center opacity-50 pointer-events-none space-y-2"
                  }
                >
                  <div
                    id="mobileSaveButton"
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setSaveAndAddAnother(false);
                    }}
                    onClick={() => {
                      setSaveAndAddAnother(false);
                    }}
                  >
                    <button type="submit" className="w-full">
                      <Button variant="primaryBlue500" width="full">
                        <ButtonText>Save</ButtonText>
                      </Button>
                    </button>
                  </div>

                  <div
                    id="mobileSaveAndAddAnotherButton"
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setSaveAndAddAnother(true);
                    }}
                    onClick={() => {
                      setSaveAndAddAnother(true);
                    }}
                  >
                    <button type="submit" className="w-full">
                      <Button variant="secondaryPrimaryTwo500" width="full">
                        <ButtonText>Save and add another</ButtonText>
                      </Button>
                    </button>
                  </div>
                </div>

                <div>
                  <Button
                    onClick={() => {
                      Router.back();
                    }}
                    variant="secondaryPrimaryTwo500"
                    width="full"
                  >
                    <ButtonText>Back</ButtonText>
                  </Button>
                </div>
              </div>
              <div className="w-full mt-6 pb-8 space-y-2 visible phone:hidden flex   justify-between">
                <div className="self-center">
                  <Button
                    onClick={() => {
                      Router.back();
                    }}
                    variant="secondaryPrimaryTwo500"
                    width="full"
                  >
                    <ButtonText>Back</ButtonText>
                  </Button>
                </div>

                <div
                  className={
                    showSaveButton
                      ? "self-center flex gap-x-8"
                      : "opacity-50 pointer-events-none self-center flex gap-x-8"
                  }
                >
                  <div
                    id="webSaveAndAddAnotherButton"
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setSaveAndAddAnother(true);
                    }}
                    onClick={() => {
                      setSaveAndAddAnother(true);
                    }}
                  >
                    <button type="submit" className="w-full">
                      <Button variant="secondaryPrimaryTwo500" width="full">
                        <ButtonText>Save and add another</ButtonText>
                      </Button>
                    </button>
                  </div>
                  <div
                    id="webSaveButton"
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setSaveAndAddAnother(false);
                    }}
                    onClick={() => {
                      setSaveAndAddAnother(false);
                    }}
                  >
                    <button type="submit" className="w-full">
                      <Button variant="primaryBlue500" width="full">
                        <ButtonText>Save</ButtonText>
                      </Button>
                    </button>
                  </div>
                </div>
              </div>
            </form>
            <div className="w-full">
              {showSavedModal ? (
                <ProcessSuccessfulModal
                  closeModal={() => {
                    setShowSavedModal(false);
                  }}
                  action="Saved"
                />
              ) : null}
              {showSaveFailed ? (
                <Modal
                  isOpen
                  onClose={() => {
                    setShowSaveFailed(false);
                  }}
                >
                  <div className="space-y-4 w-full px-4 text-center flex flex-col place-content-center">
                    <div className="self-center">
                      <WarningSign variant="red" />
                    </div>

                    <div className="text-base font-medium">
                      Failed to create new host{" "}
                    </div>
                  </div>
                </Modal>
              ) : null}
            </div>
          </div>

          {/*
          <div className="w-full flex place-contnet-center bg-white h-[600px] px-4 py-12 rounded-lg ">
            <div className="w-full self-center  text-center text-white900">
              <div className="w-full space-y-3 ">
                <div className="w-full text-2xl font-bold">
                  Create an Event To Get Started
                </div>
                <div>
                  <Button
                    variant="primaryPrimaryTwo500"
                    onClick={() => {
                      setShowCreateEventForm(true);
                    }}
                  >
                    <div className="flex gap-x-2 text-white50">
                      <div>+</div>
                      <div>Create Event</div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div> /*}
        
        {/* Modals for the page */}
          <div>
            {showTrialAccountUpgradeModal ? (
              <TrialAccountUpgradeModal
                isMobile={isMobile}
                closeButton={() => {
                  setShowTrialAccountUpgradeModal(false);
                  Router.push({ pathname: "/admin-portal/events/all-events" });
                }}
              />
            ) : null}
          </div>
          <div>
            {showLoading ? (
              <Modal
                isOpen={showLoading}
                onClose={() => {
                  setShowLoading(false);
                }}
              >
                <div className="w-full flex place-content-center">
                  <Image src={Loading} width={106} height={106} />
                </div>
              </Modal>
            ) : null}
          </div>
        </div>
      )}
    </Navigation>
  );
}

export default CreateEvent;
