import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
// import Script from "next/script";
import Router, { useRouter } from "next/router";
import { endpointUrl } from "src/services/connection";
import axios from "axios";
import Loading from "public/images/loading.gif";
import Button from "src/Admin/atoms/Button";
import Delete from "src/SharedComponents/atoms/delete";
import CrestAgileInput from "src/Admin/atoms/CrestAgileInput";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
// import FileUpload from "src/Admin/organisms/FileUpload";
import NewHost from "src/Admin//organisms/NewHost";
import Navigation from "src/Admin/organisms/Navigation";
import {
  getAllTenantsHost,
  deleteEvent,
  getEvent,
  getEventAnalitics,
  deleteEventVideo,
  getAllTenantsEventRegistrations,
  searchTenantsEventRegistrants,
} from "src/pages/api/events/admin";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import Pagination from "src/SharedComponents/molecules/Pagination";
import Backdrop from "src/Candidate/molecules/Backdrop";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Modal from "@/sharedComponents/molecules/Modal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox/MainSearchBox";
import SearchIcon from "@/sharedComponents/atoms/SearchIcon";
import { processFileSize } from "src/services/utilities/processFileSize";
import SelectedFile from "@/admin/organisms/SelectedFile";

function EventDetails(): JSX.Element {
  const router = useRouter();
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  // const [fileUploadStatus, setFileUploadStatus] = useState<boolean>(false);
  const [searchResult, setSearchResult] = useState(["empty"]);
  const [activeTab, setActiveTab] = useState<string>("details");
  const [searchTerm, setSearchTerm] = useState("");
  // const [recordedEventFileSize, setRecordedEventFileSize] = useState("");

  // Form data definitions
  const eventId = router.query.eventId;
  const [eventTitle, setEventTitle] = useState<string>("");
  const [eventType, setEventType] = useState<string>("");
  const [eventDescription, setEventDescription] = useState<string>("");
  const [eventLocation, setEventLocation] = useState<string>("");
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [eventLink, setEventLink] = useState<string>("");
  const [eventHost, setEventHost] = useState<string>("");
  const [eventHostId, setEventHostId] = useState<string>("");
  const [videoUpload, setVideoUpload] = useState<any>();
  const [uploadedFileName, setUploadedFileName] = useState<any>("");
  const [eventSaves, setEventSaves] = useState<string>("0");
  const [percentageSaves, setPercentageSaves] = useState<string>("1");
  const [population, setPopulation] = useState<any>(1);
  const [registrants, setRegistrants] = useState<any[]>([]);

  const [showCreateNewHost, setShowCreateNewHost] = useState<boolean>(false);
  const [showConfirmDeleteRecordedVideo, setShowConfirmDeleteRecordedVideo] =
    useState<boolean>(false);
  const [hosts, setHosts] = useState<any>([]);
  const [wantsRecordedVideoDeleted, setWantsRecorderVideoDeleted] =
    useState(false);

  // Progress data
  const [uploading, setUploading] = useState(false);
  const [showOngoingUploadModal, setShowOngoingUploadModal] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoUploadTimeLeft, setVideoUploadTimeLeft] = useState(0);
  const [videoAlreadyUploaded, setVideoAlreadyUploaded] = useState(0);

  // Function to delete recorded video
  const deleteRecordedVideo = () => {
    if (wantsRecordedVideoDeleted) {
      if (token !== undefined && token !== "" && eventId) {
        setShowConfirmDeleteRecordedVideo(true);
      }
    }
  };

  useEffect(() => {
    if (uploadedFileName) {
      if (uploadedFileName === "undefined" || uploadedFileName === "false") {
        // setFileUploadStatus(false);
      } else {
        // setFileUploadStatus(true);
      }
    }
  }, [uploadedFileName]);

  useEffect(() => {
    if (wantsRecordedVideoDeleted) {
      deleteRecordedVideo();
      setWantsRecorderVideoDeleted(false);
    }
  }, [wantsRecordedVideoDeleted]);

  useEffect(() => {
    if (token !== "") {
      getAllTenantsHost(token, "no").then((response: any) => {
        setHosts(response?.data?.data[0]);
      });
    }
  }, [token, showCreateNewHost]);

  useEffect(() => {
    if (token !== "") {
      getAllTenantsEventRegistrations(token, Router.query.eventId).then(
        (response: any) => {
          setRegistrants(response?.data?.data[0]);
        }
      );
    }
  }, [token]);

  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && token) {
      if (searchTerm.length > 2) {
        searchTenantsEventRegistrants(token, eventId, searchTerm).then(
          (response) => {
            setSearchResult(response.data.data[0]);
          }
        );
      } else {
        getAllTenantsEventRegistrations(token, Router.query.eventId).then(
          (response: any) => {
            setRegistrants(response?.data?.data[0]);
          }
        );
      }
    }
  }, [searchTerm]);

  useEffect(() => {
    if (Router.query.eventId && token !== "") {
      getEvent(token, Router.query.eventId).then((response) => {
        setEventTitle(response?.data?.data[0].name);
        setEventLocation(response?.data?.data[0].location);
        setEventDescription(response?.data?.data[0].description);
        setEndDate(response?.data?.data[0].event_end_date);
        setStartDate(response?.data?.data[0].event_date);
        setEndTime(response?.data?.data[0].event_end_date);
        setStartTime(response?.data?.data[0].event_date);
        setEventType(response?.data?.data[0].event_type);
        setEventLink(response?.data?.data[0].meeting_link);
        setEventHost(response?.data?.data[0].host.name);
        setEventHostId(response?.data?.data[0].host.id);
        setUploadedFileName(response?.data?.data[0].video_link);
        // setRecordedEventFileSize(response?.data?.data[0].file_size);
        setEventSaves("456");
      });
    }
  }, [token]);

  useEffect(() => {
    if (Router.query.eventId && token !== "") {
      getEventAnalitics(token, router.query.eventId).then((response: any) => {
        setEventSaves(response?.data?.data[0].total_saves);
        setPercentageSaves(response?.data?.data[0].percentage_saves);
        setPopulation(response?.data?.data[0].population);
      });
    }
  }, [token]);

  const subNavigationItems: any = ["all-events", "hosts"];
  const breadCrumbs: any = [
    "Home",
    "Events Management",
    "All Events",
    eventTitle,
  ];

  const handleSaveEvent = async (event: any) => {
    event?.preventDefault();
    setUploading(true);
    setShowOngoingUploadModal(true);
    const uploadStartTime = Date.now();
    let gottenPresignedUrl = false;
    let videoPresignedUrl = "";

    if (videoUpload instanceof File) {
      setVideoUpload(videoUpload);
    }

    const response = await axios
      .post(
        `${endpointUrl}/event/update-event`,
        {
          eventId,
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
        },
        {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      )
      .then((res) => {
        if (res?.data?.code === 201) {
          gottenPresignedUrl = true;
          if (res.data.video_presigned_url === "not_specified") {
            setShowSavedModal(true);
            setShowOngoingUploadModal(false);
            setTimeout(() => {
              setShowSavedModal(false);
              Router.reload();
            }, 2000);
          } else {
            videoPresignedUrl = res.data.video_presigned_url;
          }
        } else {
          setShowSaveFailed(true);
          setTimeout(() => {
            setShowSaveFailed(false);
          }, 3000);
        }
      });

    /*
    await updateEvent(token, {
      eventId,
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
          Router.replace({ pathname: "/admin-portal/events/all-events" });
        }, 2000);
      } else {
        setShowSaveFailed(true);
        setTimeout(() => {
          setShowSaveFailed(false);
        }, 3000);
      }
    });
    */
    if (gottenPresignedUrl) {
      if (videoPresignedUrl !== "not_specified") {
        await axios.put(videoPresignedUrl, videoUpload, {
          headers: {
            "Content-Type": videoUpload.type,
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 1)
            );
            const fileUploaded: any = processFileSize(progressEvent.loaded);
            setVideoAlreadyUploaded(fileUploaded);
            setVideoProgress(percentCompleted);
            setVideoUploadTimeLeft(
              getUploadTimeLeft(
                uploadStartTime,
                progressEvent.loaded,
                progressEvent.total || 1
              )
            );
          },
        });
      }
    }
    console.log(Response, response);
  };

  useEffect(() => {
    if (videoProgress === 100) {
      setShowSavedModal(true);
      setShowOngoingUploadModal(false);
      setTimeout(() => {
        Router.reload();
      }, 1000);
    }
  }, [videoProgress]);

  return (
    <Navigation
      activeNavigationPaneItem={"events"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="all-events"
      breadCrumbs={breadCrumbs}
      title="Events: Event Details - Admin"
    >
      <div className="w-full px-4 h-screen bg-white200  h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)]">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        <div className="w-full h-auto space-y-6">
          <div className="pt-4 font-bold text-xl">{eventTitle}</div>
          <div className=" bg-white h-auto rounded-lg">
            <div className="border-b">
              <div className="px-4 pt-6 flex gap-x-9 phone:gap-x-0 phone:justify-between font-medium h-full">
                <div
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {
                    setActiveTab("details");
                  }}
                  onClick={() => {
                    setActiveTab("details");
                  }}
                  className={
                    activeTab === "details"
                      ? "text-primaryTwo500 border-b border-b-primaryTwo500 pb-2 px-2 h-full"
                      : ""
                  }
                >
                  Event Details
                </div>
                <div
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {
                    setActiveTab("analytics");
                  }}
                  onClick={() => {
                    setActiveTab("analytics");
                  }}
                  className={
                    activeTab === "analytics"
                      ? "text-primaryTwo500 border-b border-b-primaryTwo500 pb-2 px-2 h-full"
                      : ""
                  }
                >
                  Event Analytics
                </div>
                <div
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {
                    setActiveTab("registrants");
                  }}
                  onClick={() => {
                    setActiveTab("registrants");
                  }}
                  className={
                    activeTab === "registrants"
                      ? "text-primaryTwo500 border-b border-b-primaryTwo500 pb-2 px-2 h-full"
                      : ""
                  }
                >
                  Registrants
                </div>
              </div>
            </div>
            {activeTab === "details" ? (
              <form onSubmit={handleSaveEvent}>
                <div className="bg-white200 space-y-6">
                  <div className="w-full p-4 space-y-4 bg-white rounded-b-lg">
                    <div className="w-full mt-2 p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                      Event Content
                    </div>
                    <div className="space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                      <CrestAgileInput
                        textLimit={255}
                        label="Event Title"
                        value={eventTitle}
                        placeholder={eventTitle}
                        getInputedValue={setEventTitle}
                        variant="text"
                        width="full"
                        height="small"
                      />
                      <CrestAgileInput
                        textLimit={255}
                        label="Event Type"
                        value={eventType}
                        placeholder={eventType}
                        getInputedValue={setEventType}
                        variant="text"
                        width="full"
                        height="small"
                      />
                      <CrestAgileInput
                        textLimit={5000}
                        label="Description"
                        value={eventDescription}
                        placeholder={eventDescription}
                        getInputedValue={setEventDescription}
                        variant="textarea"
                        width="full"
                      />

                      <CrestAgileInput
                        textLimit={255}
                        label="Event Location"
                        value={eventLocation}
                        placeholder={eventLocation}
                        getInputedValue={setEventLocation}
                        variant="text"
                        width="full"
                        height="small"
                      />

                      <div className="w-full flex flex-row gap-x-4 justify-between phone:gap-x-0 phone:flex-col phone:space-y-3">
                        <div className="basis-full">
                          <CrestAgileInput
                            variant="date"
                            width="full"
                            value={startDate}
                            label="Start Date"
                            defaultDate={
                              startDate || "2024-11-25T14:21:25.091Z"
                            }
                            getInputedValue={setStartDate}
                          />
                        </div>

                        <div className="basis-full">
                          <CrestAgileInput
                            variant="time"
                            label="Start Time(UTC)"
                            width="full"
                            value={new Date(startTime)}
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
                            width="full"
                            value={endDate}
                            defaultDate={endDate || "2024-11-25T14:21:25.091Z"}
                            getInputedValue={setEndDate}
                          />
                        </div>

                        <div className="basis-full">
                          <CrestAgileInput
                            variant="time"
                            label="End Time(UTC)"
                            width="full"
                            value={new Date(endTime)}
                            defaultTime={new Date(endTime)}
                            getInputedValue={setEndTime}
                          />
                        </div>
                      </div>

                      <div className="w-full flex flex-row gap-x-4 phone:gap-x-0 phone:flex-col phone:flex-col-reverse phone:gap-y-3">
                        <div className="basis-full">
                          <CrestAgileInput
                            textLimit={255}
                            label="Host"
                            placeholder={eventHost}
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
                            textLimit={255}
                            label="Event Link"
                            value={eventLink}
                            placeholder={eventLink}
                            getInputedValue={setEventLink}
                            variant="text"
                            height="small"
                            width="full"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Button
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
                  {/*
                  <div className="flex bg-white h-auto rounded-lg">
                    <div className="w-full p-4 space-y-4">
                      <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                        Recorded Event
                      </div>

                      <FileUpload
                        type="video"
                        mkv
                        mp4
                        webp
                        maximumFileSize="2GB"
                        fileSize={recordedEventFileSize}
                        uploadedFileSize={setRecordedEventFileSize}
                        uploadFile={setVideoUpload}
                        uploadedFileName={uploadedFileName}
                        fileUploadSuccess={fileUploadStatus}
                        deleteUploadFile={setShowConfirmDeleteRecordedVideo}
                        progress={videoProgress}
                        totalToUpload={""}
                        alreadyUploaded={videoAlreadyUploaded}
                        timeLeft={videoUploadTimeLeft}
                        uploading={uploading}
                      />
                    </div>
                  </div>
                  */}
                  <div className="w-full space-y-2 hidden phone:inline-block flex  phone:flex-col">
                    <div>
                      <button type="submit" className="w-full">
                        <Button
                          variant="primaryBlue500"
                          width="full"
                          onClick={() => {}}
                        >
                          <ButtonText>Save changes</ButtonText>
                        </Button>
                      </button>
                    </div>

                    <div>
                      <Button
                        variant="secondaryPrimaryTwo500"
                        width="full"
                        onClick={() => {
                          Router.back();
                        }}
                      >
                        <ButtonText>Back</ButtonText>
                      </Button>
                    </div>
                    <div>
                      <Button
                        onClick={() => {
                          setShowConfirmDelete(true);
                        }}
                        variant="secondaryRed500"
                        width="full"
                      >
                        <ButtonText>Delete</ButtonText>
                      </Button>
                    </div>
                  </div>
                  <div className="w-full mt-5 pb-8 space-y-2 visible phone:hidden flex   justify-between">
                    <div className="self-center">
                      <Button
                        onClick={() => {
                          setShowConfirmDelete(true);
                        }}
                        variant="secondaryRed500"
                        width="full"
                      >
                        <ButtonText>Delete</ButtonText>
                      </Button>
                    </div>

                    <div className="self-center flex gap-x-8">
                      <div>
                        <Button
                          variant="secondaryPrimaryTwo500"
                          width="full"
                          onClick={() => {
                            Router.back();
                          }}
                        >
                          <ButtonText>Back</ButtonText>
                        </Button>
                      </div>
                      <div>
                        <button type="submit" className="w-full">
                          <Button
                            variant="primaryBlue500"
                            width="full"
                            onClick={() => {}}
                          >
                            <ButtonText>Save changes</ButtonText>
                          </Button>
                        </button>
                      </div>
                    </div>
                  </div>
                  {showCreateNewHost ? (
                    <Backdrop>
                      <div className="w-[800px] px-4 py-8 h-[55px]  overflow-y-scroll no-scrollbar">
                        <NewHost
                          created={setShowSavedModal}
                          show={setShowCreateNewHost}
                          variant="modal"
                        />
                      </div>
                    </Backdrop>
                  ) : (
                    ""
                  )}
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
                            Failed to update event{" "}
                          </div>
                        </div>
                      </Modal>
                    ) : null}
                  </div>
                  {showLoading ? <LoadingSpinner /> : null}
                </div>
              </form>
            ) : activeTab === "analytics" ? (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-6">
                    <div className="flex justify-between border-b p-4">
                      <div className="flex gap-x-2 p-2">
                        <div>Showing:</div>
                        <div className="border rounded px-1 py-1">All time</div>
                      </div>

                      <div className="border-l px-4 self-center">
                        <div className=" phone:hidden">
                          {/*
                          <Button variant="primaryPrimaryTwo500">
                            <div className="flex">
                              
                              <div className="self-center">
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M8.6663 7.83333C8.53964 7.83333 8.41297 7.78667 8.31297 7.68667C8.11964 7.49333 8.11964 7.17333 8.31297 6.98L13.7796 1.51333C13.973 1.32 14.293 1.32 14.4863 1.51333C14.6796 1.70667 14.6796 2.02667 14.4863 2.22L9.01964 7.68667C8.91964 7.78667 8.79297 7.83333 8.6663 7.83333Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M14.6668 5.03333C14.3935 5.03333 14.1668 4.80666 14.1668 4.53333V1.83333H11.4668C11.1935 1.83333 10.9668 1.60666 10.9668 1.33333C10.9668 1.05999 11.1935 0.833328 11.4668 0.833328H14.6668C14.9401 0.833328 15.1668 1.05999 15.1668 1.33333V4.53333C15.1668 4.80666 14.9401 5.03333 14.6668 5.03333Z"
                                    fill="white"
                                  />
                                  <path
                                    d="M9.99967 15.1667H5.99967C2.37967 15.1667 0.833008 13.62 0.833008 10V6C0.833008 2.38 2.37967 0.833328 5.99967 0.833328H7.33301C7.60634 0.833328 7.83301 1.05999 7.83301 1.33333C7.83301 1.60666 7.60634 1.83333 7.33301 1.83333H5.99967C2.92634 1.83333 1.83301 2.92666 1.83301 6V10C1.83301 13.0733 2.92634 14.1667 5.99967 14.1667H9.99967C13.073 14.1667 14.1663 13.0733 14.1663 10V8.66666C14.1663 8.39333 14.393 8.16666 14.6663 8.16666C14.9397 8.16666 15.1663 8.39333 15.1663 8.66666V10C15.1663 13.62 13.6197 15.1667 9.99967 15.1667Z"
                                    fill="white"
                                  />
                                </svg>
                              </div>
                              <ButtonText>Export</ButtonText>
                              
                            </div>
                          </Button>
                          */}
                        </div>
                        <div className=" desktop:hidden tablet:hidden laptop:hidden plasma:hidden">
                          {" "}
                          <svg
                            width="26"
                            height="26"
                            viewBox="0 0 26 26"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              x="0.5"
                              y="0.5"
                              width="25"
                              height="25"
                              rx="1.5"
                              fill="#EEE7F8"
                            />
                            <rect
                              x="0.5"
                              y="0.5"
                              width="25"
                              height="25"
                              rx="1.5"
                              stroke="#663AC9"
                            />
                            <path
                              d="M12.8883 15.6462L12.1908 16.2927V12.4998C12.1908 12.3672 12.1339 12.24 12.0328 12.1462C11.9316 12.0525 11.7944 11.9998 11.6513 11.9998C11.5082 11.9998 11.371 12.0525 11.2698 12.1462C11.1687 12.24 11.1118 12.3672 11.1118 12.4998V16.2927L10.4143 15.6462C10.3125 15.5551 10.1762 15.5047 10.0348 15.5058C9.89334 15.507 9.75803 15.5596 9.65801 15.6523C9.55799 15.745 9.50125 15.8704 9.50002 16.0015C9.49879 16.1326 9.55317 16.2589 9.65144 16.3532L11.2699 17.8531C11.32 17.8997 11.3795 17.9366 11.4451 17.9618C11.5106 17.987 11.5809 18 11.6518 18C11.7228 18 11.7931 17.987 11.8586 17.9618C11.9241 17.9366 11.9837 17.8997 12.0338 17.8531L13.6522 16.3532C13.7505 16.2589 13.8049 16.1326 13.8037 16.0015C13.8024 15.8704 13.7457 15.745 13.6457 15.6523C13.5456 15.5596 13.4103 15.507 13.2689 15.5058C13.1274 15.5047 12.9912 15.5551 12.8894 15.6462H12.8883Z"
                              fill="#663AC9"
                            />
                            <path
                              d="M16.3486 9.64637L14.7301 8.14641C14.6799 8.09976 14.6201 8.06287 14.5542 8.03792C14.4223 7.98736 14.2741 7.98736 14.1421 8.03792C14.0762 8.06287 14.0165 8.09976 13.9662 8.14641L12.3478 9.64637C12.2495 9.74067 12.1951 9.86696 12.1963 9.99806C12.1976 10.1292 12.2543 10.2546 12.3543 10.3473C12.4544 10.44 12.5897 10.4925 12.7311 10.4937C12.8726 10.4948 13.0088 10.4444 13.1106 10.3533L13.8092 9.70687V13.4997C13.8092 13.6324 13.8661 13.7595 13.9672 13.8533C14.0684 13.9471 14.2056 13.9997 14.3487 13.9997C14.4918 13.9997 14.629 13.9471 14.7302 13.8533C14.8313 13.7595 14.8882 13.6324 14.8882 13.4997V9.70687L15.5857 10.3533C15.6875 10.4444 15.8238 10.4948 15.9652 10.4937C16.1067 10.4925 16.242 10.44 16.342 10.3473C16.442 10.2546 16.4988 10.1292 16.5 9.99806C16.5012 9.86696 16.4468 9.74067 16.3486 9.64637Z"
                              fill="#663AC9"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="flex phone:flex-col gap-x-4 phone:gap-x-0 gap-y-0 phone:gap-y-4 p-4">
                      <div className="p-4 bg-white border rounded space-y-4 basis-full">
                        <div className="flex gap-x-1">
                          <div className="self-center">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M8.1075 12.7125C7.965 12.7125 7.8225 12.66 7.71 12.5475L6.585 11.4225C6.3675 11.205 6.3675 10.845 6.585 10.6275C6.8025 10.41 7.1625 10.41 7.38 10.6275L8.1075 11.355L10.71 8.75251C10.9275 8.53501 11.2875 8.53501 11.505 8.75251C11.7225 8.97001 11.7225 9.33001 11.505 9.54751L8.505 12.5475C8.4 12.66 8.25 12.7125 8.1075 12.7125Z"
                                fill="#555555"
                              />
                              <path
                                d="M10.5 5.0625H7.5C6.78 5.0625 5.4375 5.0625 5.4375 3C5.4375 0.9375 6.78 0.9375 7.5 0.9375H10.5C11.22 0.9375 12.5625 0.9375 12.5625 3C12.5625 3.72 12.5625 5.0625 10.5 5.0625ZM7.5 2.0625C6.7575 2.0625 6.5625 2.0625 6.5625 3C6.5625 3.9375 6.7575 3.9375 7.5 3.9375H10.5C11.4375 3.9375 11.4375 3.7425 11.4375 3C11.4375 2.0625 11.2425 2.0625 10.5 2.0625H7.5Z"
                                fill="#555555"
                              />
                              <path
                                d="M11.25 17.0625H6.75C2.535 17.0625 1.6875 15.1275 1.6875 12V7.50001C1.6875 4.08001 2.925 2.61751 5.97 2.46001C6.2775 2.44501 6.5475 2.67751 6.5625 2.99251C6.5775 3.30751 6.3375 3.56251 6.03 3.57751C3.9 3.69751 2.8125 4.33501 2.8125 7.50001V12C2.8125 14.775 3.36 15.9375 6.75 15.9375H11.25C14.64 15.9375 15.1875 14.775 15.1875 12V7.50001C15.1875 4.33501 14.1 3.69751 11.97 3.57751C11.6625 3.56251 11.4225 3.29251 11.4375 2.98501C11.4525 2.67751 11.715 2.43751 12.03 2.45251C15.075 2.61751 16.3125 4.08001 16.3125 7.49251V11.9925C16.3125 15.1275 15.465 17.0625 11.25 17.0625Z"
                                fill="#555555"
                              />
                            </svg>
                          </div>
                          <div className="self-center">Total Registrations</div>
                        </div>
                        <div className="flex space-x-2">
                          <div className="text-xl font-bold self-center">
                            {registrants.length}
                          </div>
                          <div className="text-green500 text-sm">
                            {(registrants.length * 100) / population}%
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border rounded space-y-4 basis-full">
                        <div className="flex gap-x-1">
                          <div className="self-center">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M8.48249 13.5C8.47499 13.5 8.47499 13.5 8.46749 13.5C7.68749 13.4925 7.02749 13.005 6.79499 12.2625L5.33249 7.55248C5.13749 6.91498 5.30249 6.23248 5.77499 5.76748C6.23999 5.30248 6.91499 5.13746 7.54499 5.33246L12.2625 6.79497C13.0125 7.02747 13.5 7.68748 13.5075 8.46748C13.515 9.24748 13.0425 9.90748 12.3 10.155L11.01 10.59C10.815 10.6575 10.6725 10.8 10.605 10.9875L10.1625 12.285C9.91499 13.0275 9.25499 13.5 8.48249 13.5ZM7.00499 6.37498C6.77999 6.37498 6.62999 6.49498 6.56249 6.56248C6.38999 6.73498 6.32999 6.98247 6.40499 7.21497L7.8675 11.925C7.995 12.3375 8.36249 12.375 8.47499 12.375C8.56499 12.3675 8.94749 12.345 9.08249 11.9325L9.52499 10.635C9.69749 10.1175 10.1175 9.69748 10.635 9.52498L11.925 9.08997C11.925 9.08997 11.925 9.08997 11.9325 9.08997C12.345 8.95497 12.375 8.58747 12.375 8.48247C12.375 8.36997 12.3375 8.00248 11.925 7.87498L7.20749 6.41247C7.13249 6.38247 7.06499 6.37498 7.00499 6.37498Z"
                                fill="#555555"
                              />
                              <path
                                d="M9 17.0625C4.5525 17.0625 0.9375 13.4475 0.9375 9C0.9375 4.5525 4.5525 0.9375 9 0.9375C13.4475 0.9375 17.0625 4.5525 17.0625 9C17.0625 13.4475 13.4475 17.0625 9 17.0625ZM9 2.0625C5.175 2.0625 2.0625 5.175 2.0625 9C2.0625 12.825 5.175 15.9375 9 15.9375C12.825 15.9375 15.9375 12.825 15.9375 9C15.9375 5.175 12.825 2.0625 9 2.0625Z"
                                fill="#555555"
                              />
                            </svg>
                          </div>
                          <div className="self-center">Total Clicks</div>
                        </div>
                        <div className="flex space-x-2">
                          <div className="text-xl font-bold self-center">
                            {registrants[0]?.event?.interractions}
                          </div>
                          <div className="text-green500 text-sm" />
                        </div>
                      </div>
                      <div className="p-4 bg-white border rounded space-y-4 basis-full">
                        <div className="flex gap-x-1">
                          <div className="self-center">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M2.47517 17.0625C2.20517 17.0625 1.94267 16.995 1.71767 16.86C1.21517 16.5675 0.930176 15.9825 0.930176 15.255V6.73498C0.930176 5.13748 2.22766 3.83997 3.82516 3.83997H9.66019C11.2577 3.83997 12.5552 5.13748 12.5552 6.73498V15.255C12.5552 15.9825 12.2702 16.56 11.7677 16.86C11.2652 17.1525 10.6202 17.1225 9.98268 16.77L7.03519 15.1275C6.89269 15.045 6.59266 15.045 6.45016 15.1275L3.50267 16.77C3.15767 16.965 2.80517 17.0625 2.47517 17.0625ZM3.83267 4.97247C2.85767 4.97247 2.06268 5.76746 2.06268 6.74246V15.2625C2.06268 15.57 2.15268 15.81 2.29518 15.8925C2.43768 15.975 2.69269 15.9375 2.96269 15.7875L5.91019 14.145C6.39019 13.8825 7.11018 13.8825 7.59018 14.145L10.5377 15.7875C10.8077 15.9375 11.0552 15.975 11.2052 15.8925C11.3477 15.81 11.4377 15.57 11.4377 15.2625V6.74246C11.4377 5.76746 10.6427 4.97247 9.66769 4.97247H3.83267Z"
                                fill="#555555"
                              />
                              <path
                                d="M11.0175 17.0625C10.6875 17.0625 10.3425 16.965 9.99001 16.7775L7.04251 15.135C6.90001 15.06 6.59248 15.06 6.44998 15.135L3.50999 16.7775C2.87249 17.13 2.21999 17.16 1.72499 16.8675C1.22249 16.575 0.9375 15.99 0.9375 15.27V6.74997C0.9375 5.15247 2.23499 3.85498 3.83249 3.85498H9.66751C11.265 3.85498 12.5625 5.15247 12.5625 6.74997V15.27C12.5625 15.99 12.2775 16.575 11.775 16.8675C11.55 16.995 11.295 17.0625 11.0175 17.0625ZM6.75 13.95C7.05 13.95 7.3425 14.0175 7.59 14.1525L10.5375 15.795C10.8075 15.945 11.0625 15.9825 11.205 15.8925C11.3475 15.81 11.4375 15.57 11.4375 15.2625V6.74246C11.4375 5.76746 10.6425 4.97247 9.66751 4.97247H3.83249C2.85749 4.97247 2.0625 5.76746 2.0625 6.74246V15.2625C2.0625 15.57 2.1525 15.81 2.295 15.8925C2.4375 15.975 2.69251 15.9375 2.96251 15.7875L5.91 14.145C6.15 14.0175 6.45 13.95 6.75 13.95Z"
                                fill="#555555"
                              />
                              <path
                                d="M15.5175 14.1525C15.1875 14.1525 14.8425 14.055 14.49 13.8675L11.7225 12.3225C11.5425 12.225 11.4375 12.0375 11.4375 11.835V6.75C11.4375 5.775 10.6425 4.98001 9.66751 4.98001H6C5.6925 4.98001 5.4375 4.72501 5.4375 4.41751V3.84C5.4375 2.2425 6.73499 0.945007 8.33249 0.945007H14.1675C15.765 0.945007 17.0625 2.2425 17.0625 3.84V12.36C17.0625 13.08 16.7775 13.665 16.275 13.9575C16.05 14.085 15.795 14.1525 15.5175 14.1525ZM12.5625 11.4975L15.0375 12.885C15.3075 13.035 15.555 13.0725 15.705 12.9825C15.855 12.8925 15.9375 12.66 15.9375 12.3525V3.83249C15.9375 2.85749 15.1425 2.0625 14.1675 2.0625H8.33249C7.35749 2.0625 6.5625 2.85749 6.5625 3.83249V3.8475H9.66751C11.265 3.8475 12.5625 5.14499 12.5625 6.74249V11.4975Z"
                                fill="#555555"
                              />
                            </svg>
                          </div>
                          <div className="self-center">Total Saves</div>
                        </div>
                        <div className="flex space-x-2">
                          <div className="text-xl font-bold self-center">
                            {eventSaves}
                          </div>
                          <div className="text-green500 text-sm">
                            {percentageSaves}%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTab === "registrants" ? (
              <div className="border-b">
                <div className="py-4">
                  <div className="flex justify-between px-4 gap-x-2 w-full laptop:hidden desktop:hidden plasma:hidden tablet:hidden">
                    <div className="w-full">
                      <MainSearchBox
                        placeholder="Search Registrants"
                        retrieveSearchTerm={setSearchTerm}
                      />
                    </div>
                  </div>
                  <div className="flex border-b justify-between gap-x-2 w-full px-4 pb-4 phone:hidden">
                    <div className="self-center font-bold text-xl">
                      Registrant
                    </div>

                    <div className="flex gap-x-1">
                      <div className="w-full">
                        <MainSearchBox
                          placeholder="Search Registrant"
                          retrieveSearchTerm={setSearchTerm}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    {searchResult[0] === "empty" ? (
                      registrants.length < 1 ? (
                        <div className="w-full text-center py-40">
                          <div className="w-full flex place-content-center ">
                            <svg
                              width="65"
                              height="64"
                              viewBox="0 0 65 64"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                opacity="0.4"
                                d="M43.8068 9.73334H21.1934C14.6068 9.73334 9.27344 15.0933 9.27344 21.6533V46.7467C9.27344 53.3067 14.6334 58.6667 21.1934 58.6667H43.7801C50.3668 58.6667 55.7001 53.3067 55.7001 46.7467V21.6533C55.7268 15.0667 50.3668 9.73334 43.8068 9.73334Z"
                                fill="#292D32"
                              />
                              <path
                                d="M38.7667 5.33331H26.2334C23.46 5.33331 21.1934 7.57331 21.1934 10.3466V12.8533C21.1934 15.6266 23.4334 17.8666 26.2067 17.8666H38.7667C41.54 17.8666 43.78 15.6266 43.78 12.8533V10.3466C43.8067 7.57331 41.54 5.33331 38.7667 5.33331Z"
                                fill="#292D32"
                              />
                            </svg>
                          </div>

                          <div>No registrants for this event yet</div>
                        </div>
                      ) : (
                        <div className="w-full">
                          <div className="px-4 phone:hidden">
                            <div>
                              <div className="flex bg-[#F9FAFB] h-[50px] px-2 pt-4 text-black900 text-xs font-bold border-b">
                                <div className="w-3/12">Email</div>
                                <div className="w-3/12">Firstname</div>
                                <div className="w-3/12">Lastname</div>
                                <div className="w-3/12">Country</div>
                              </div>

                              {registrants?.map((registrant: any) => (
                                <div className="flex h-[50px] px-2 pt-4 text-black900 text-xs  border-b">
                                  <div className="w-3/12">
                                    {registrant.user.email}
                                  </div>
                                  <div className="w-3/12">
                                    {registrant.user.first_name}
                                  </div>
                                  <div className="w-3/12">
                                    {registrant.user.last_name}
                                  </div>
                                  <div className="w-3/12">
                                    {registrant.user.country}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="py-4">
                            <div className="px-4 laptop:hidden desktop:hidden plasma:hidden tablet:hidden">
                              <div className="bg-[#F9FAFB] h-[50px] px-2 pt-4 text-black900 text-xs font-bold">
                                EMAIL ADDRESS
                              </div>
                              {registrants?.map((registrant: any) => (
                                <div className="h-[50px] bg-gray200 underline text-primaryTwo500 px-2 py-2 border">
                                  {registrant.user.email}
                                </div>
                              ))}
                            </div>

                            <div className="w-full  flex phone:flex-col py-4">
                              <div className="w-full px-4 self-center phone:text-center font-bold">
                                {registrants.length} Registrant
                              </div>
                              <div className="w-full flex gap-x-1 place-content-center">
                                <Pagination
                                  itemsPerPage={10}
                                  currentPage={1}
                                  listOfItems={registrants}
                                  setCurrentPage={() => {}}
                                  setItemsPerPage={() => {}}
                                  loadUserOption={() => {}}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    ) : searchResult.length < 1 ? (
                      <div className="w-full h-3/5">
                        <div className="w-full h-full mt-8 flex place-content-center ">
                          <div className=" self-center">
                            <SearchIcon usage="Page" />
                          </div>
                        </div>
                        <div className="text-center text-black500">
                          No search results for the registrant specified
                        </div>
                      </div>
                    ) : (
                      <div className="w-full">
                        <div className="px-4 phone:hidden">
                          <div>
                            <div className="flex bg-[#F9FAFB] h-[50px] px-2 pt-4 text-black900 text-xs font-bold border-b">
                              <div className="w-3/12">Email</div>
                              <div className="w-3/12">Firstname</div>
                              <div className="w-3/12">Lastname</div>
                              <div className="w-3/12">Country</div>
                            </div>

                            {searchResult?.map((registrant: any) => (
                              <div className="flex h-[50px] px-2 pt-4 text-black900 text-xs  border-b">
                                <div className="w-3/12">
                                  {registrant.user.email}
                                </div>
                                <div className="w-3/12">
                                  {registrant.user.first_name}
                                </div>
                                <div className="w-3/12">
                                  {registrant.user.last_name}
                                </div>
                                <div className="w-3/12">
                                  {registrant.user.country}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="py-4">
                          <div className="px-4 laptop:hidden desktop:hidden plasma:hidden tablet:hidden">
                            <div className="bg-[#F9FAFB] h-[50px] px-2 pt-4 text-black900 text-xs font-bold">
                              EMAIL ADDRESS
                            </div>
                            {searchResult?.map((registrant: any) => (
                              <div className="h-[50px] bg-gray200 underline text-primaryTwo500 px-2 py-2 border">
                                {registrant.user.email}
                              </div>
                            ))}
                          </div>

                          <div className="w-full  flex phone:flex-col py-4">
                            <div className="w-full px-4 self-center phone:text-center font-bold">
                              {registrants.length} Registrant
                            </div>
                            <div className="w-full flex gap-x-1 place-content-center">
                              <Pagination
                                itemsPerPage={10}
                                currentPage={1}
                                listOfItems={registrants}
                                setCurrentPage={() => {}}
                                setItemsPerPage={() => {}}
                                loadUserOption={() => {}}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          {activeTab === "analytics" ? (
            <div className="mt-6">
              {/*
              <div className="w-full mt-6 tablet:hidden desktop:hidden laptop:hidden plasma:hidden">
                <Button variant="primaryPrimaryTwo500" width="full">
                  <ButtonText>Export</ButtonText>
                </Button>
              </div>
              */}
            </div>
          ) : (
            ""
          )}
        </div>

        {/* Modals for the page */}
        <div>
          {showDeleteModal ? (
            <ProcessSuccessfulModal
              closeModal={() => {
                setShowDeleteModal(false);
              }}
              action="Deleted"
            />
          ) : null}
          <Modal
            isOpen={showConfirmDelete}
            onClose={() => {
              setShowConfirmDelete(false);
            }}
          >
            <div className="w-full">
              <div className="space-y-12 px-4">
                <div className="w-full flex place-content-center ">
                  <div className="mt-8">
                    <Delete usage="Modal" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-xl font-medium">
                    Are you sure you want to delete this event?
                  </div>
                  <div>
                    All information related to this event will also be deleted
                  </div>
                </div>

                <div className="w-full flex gap-x-2 place-content-center">
                  <div>
                    <Button
                      variant="secondaryBlack500"
                      onClick={() => {
                        setShowConfirmDelete(false);
                      }}
                    >
                      <ButtonText>No, Cancel</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="primaryRed500"
                      onClick={() => {
                        setShowLoading(true);
                        setShowConfirmDelete(false);
                        if (token) {
                          deleteEvent(token, eventId).then((response: any) => {
                            if (response?.data?.code === 200) {
                              setShowLoading(false);
                              setShowDeleteModal(true);

                              setTimeout(() => {
                                setShowDeleteModal(false);
                                Router.replace({
                                  pathname: "/admin-portal/events/all-events",
                                });
                              }, 1000);
                            }
                          });
                        }
                      }}
                    >
                      <ButtonText>Yes, Delete</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
          {/* Confirm the delete of recorded event */}
          <Modal
            isOpen={showConfirmDeleteRecordedVideo}
            onClose={() => {
              setShowConfirmDeleteRecordedVideo(false);
            }}
          >
            <div className="w-full">
              <div className="space-y-12 px-4">
                <div className="w-full flex place-content-center ">
                  <div className="mt-8">
                    <Delete usage="Modal" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-xl font-medium">
                    Are you sure you want to delete this video?
                  </div>
                  <div>
                    This event will no longer have a video recording attached to
                    it.
                  </div>
                </div>

                <div className="w-full flex gap-x-2 place-content-center">
                  <div>
                    <Button
                      variant="secondaryBlack500"
                      onClick={() => {
                        setShowConfirmDeleteRecordedVideo(false);
                      }}
                    >
                      <ButtonText>No, Cancel</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="primaryRed500"
                      onClick={() => {
                        if (eventId) {
                          deleteEventVideo(token, eventId).then(
                            (response: any) => {
                              if (response?.data?.code === 200) {
                                setShowConfirmDeleteRecordedVideo(false);
                                setShowDeleteModal(true);
                                setTimeout(() => {
                                  setShowDeleteModal(true);
                                  setShowDeleteModal(false);
                                }, 1000);
                                setTimeout(() => {
                                  Router.reload();
                                }, 1100);
                              }
                            }
                          );
                        }
                      }}
                    >
                      <ButtonText>Yes, Delete</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
        </div>
        {showOngoingUploadModal ? (
          <div className=" ">
            <Modal
              isOpen={showOngoingUploadModal}
              onClose={() => {
                setShowOngoingUploadModal(false);
              }}
            >
              <div className="py-8 space-y-12">
                <div className="w-full flex place-content-center">
                  <Image src={Loading} width={106} height={106} />
                </div>
                <div className="space-y-6">
                  <div>
                    {videoUpload instanceof File ? (
                      <SelectedFile
                        uploading={uploading}
                        handleDelete={() => {}}
                        progress={videoProgress}
                        timeLeft={videoUploadTimeLeft}
                        showCancelButton={false}
                        showTitle={false}
                        fileName={videoUpload.name}
                        type={videoUpload.type}
                        alreadyUploaded={videoAlreadyUploaded}
                        totalToUpload={""}
                        fileSize={processFileSize(videoUpload.size)}
                        handleClick={() => {}}
                        handleFileChange={() => {}}
                      />
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="w-full border border-dashed" />
                  {!(videoUpload instanceof File) ? (
                    <div className="w-full">Event is being Updated...</div>
                  ) : (
                    <div className="text-black600">
                      <div className="font-medium text-lg">
                        While the upload is ongoing...
                      </div>
                      <div className="px-2 font-normal text-base">
                        <div className="flex gap-x-3">
                          <div className="self-center h-1 w-1 rounded-full bg-black600" />
                          <div>
                            You can open a new tab to continue working{" "}
                            <span
                              className="underline text-blue500 cursor-pointer"
                              role="button"
                              tabIndex={0}
                              onKeyDown={() => {}}
                              onClick={() => {
                                window.open(
                                  "/admin-portal/video-library",
                                  "_blank"
                                );
                              }}
                            >
                              Go to your Dashboard
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="px-2 font-normal text-base">
                        <div className="flex gap-x-3">
                          <div className="self-center h-1 w-1 rounded-full bg-black600" />
                          <div>
                            Note that your uploads will continue, we will notify
                            you once uploads are complete.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Modal>
          </div>
        ) : (
          ""
        )}
      </div>
    </Navigation>
  );
}

export default EventDetails;
