import { useState, useEffect } from "react";
import Router from "next/router";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import { getAllTenantsHost } from "src/pages/api/events/admin";
import { getSessionDetails } from "src/pages/api/user";
import Backdrop from "src/Candidate/molecules/Backdrop";
// import { NewEventProps } from "./NewEvent.types";
import Button from "../../atoms/Button";
import FileUpload from "../FileUpload";
import CrestAgileInput from "../../atoms/CrestAgileInput";
import NewHost from "../NewHost";

function NewEvent(): JSX.Element {
  const [token, setToken] = useState<string>();

  useEffect(() => {
    if (token === undefined) {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  // Form data definitions
  const [eventTitle, setEventTitle] = useState<string>("");
  const [eventType, setEventType] = useState<string>("");
  const [eventDescription, setEventDescription] = useState<string>("");
  const [eventLocation, setEventLocation] = useState<string>("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [eventLink, setEventLink] = useState<string>("");
  const [eventHost, setEventHost] = useState<string>("");
  const [recordedEventFileSize, setRecordedEventFileSize] =
    useState<string>("");

  const [showCreateNewHost, setShowCreateNewHost] = useState<boolean>(false);
  const [hosts, setHosts] = useState<any>([]);

  useEffect(() => {
    if (token !== undefined) {
      getAllTenantsHost(token, "no").then((response: any) => {
        if (response?.status === 200) {
          setHosts(response?.data.data[0]);
        } else {
          console.log(
            startDate,
            endDate,
            startTime,
            endTime,
            showCreateNewHost,
            recordedEventFileSize
          );
        }
      });
    }
  }, [token]);

  return (
    <div className="w-full h-full space-y-6">
      {showCreateNewHost ? (
        <Backdrop>
          <div className="w-[800px] px-4 py-8 h-[55px]  overflow-y-scroll no-scrollbar">
            <NewHost
              created={() => {}}
              show={setShowCreateNewHost}
              variant="modal"
            />
          </div>
        </Backdrop>
      ) : (
        <div>
          <div className="font-bold text-xl">Create Event</div>
          <div className="flex mt-4 bg-white h-full rounded-lg">
            <div className="w-full p-4 space-y-4">
              <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                Event Content
              </div>
              <div className="space-y-4 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                <CrestAgileInput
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
                  textLimit={255}
                  label="Description"
                  placeholder="Description"
                  value={eventDescription}
                  getInputedValue={setEventDescription}
                  variant="textarea"
                  width="full"
                  height="small"
                />

                <CrestAgileInput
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
                  <div className="basis-full">
                    <CrestAgileInput
                      variant="date"
                      label="Start Date"
                      getInputedValue={setStartDate}
                      width="full"
                      height="small"
                    />
                  </div>
                  <div className="basis-full">
                    <CrestAgileInput
                      variant="time"
                      label="Start Time(UTC)"
                      width="full"
                      height="small"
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
                      getInputedValue={setEndDate}
                      height="small"
                    />
                  </div>
                  <div className="basis-full">
                    <CrestAgileInput
                      variant="time"
                      label="End Time(UTC)"
                      width="full"
                      height="small"
                      getInputedValue={setEndTime}
                    />
                  </div>
                </div>
                <div className="w-full flex flex-row gap-x-4 phone:gap-x-0 phone:flex-col phone:flex-col-reverse phone:gap-y-3">
                  <div className="basis-full">
                    <CrestAgileInput
                      textLimit={255}
                      label="Host"
                      placeholder="--------"
                      value={eventHost}
                      variant="selectBox"
                      selectOptions={hosts?.map((n: any) => n.name)}
                      getInputedValue={setEventHost}
                      height="small"
                      width="full"
                    />
                  </div>
                  <div className="basis-full">
                    <CrestAgileInput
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
          </div>
          <div className="flex bg-white h-full rounded-lg">
            <div className="w-full p-4 space-y-4">
              <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                Recorded Event
              </div>
              <FileUpload
                type="video"
                uploadedFileSize={setRecordedEventFileSize}
                jpg
                png
                maximumFileSize="2GB"
                fileSize={recordedEventFileSize}
                uploadFile={FileUpload}
                uploadedFileName={"undefined"}
                deleteUploadFile={() => {}}
                fileUploadSuccess={false}
                progress={0}
                alreadyUploaded={""}
                totalToUpload={""}
                timeLeft={""}
                uploading={false}
              />
            </div>
          </div>
          <div className="w-full py-6 mb-6 space-y-2 hidden phone:inline-block flex  phone:flex-col">
            <div>
              <Button variant="primaryPrimaryTwo500" width="full">
                <ButtonText>Save changes</ButtonText>
              </Button>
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
              <Button onClick={() => {}} variant="secondaryRed500" width="full">
                <ButtonText>Delete</ButtonText>
              </Button>
            </div>
          </div>

          <div className="w-full pb-8 space-y-2 visible phone:hidden flex mt-5 justify-between">
            <div className="self-center">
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

            <div className="self-center flex gap-x-8">
              <div>
                <Button
                  variant="secondaryPrimaryTwo500"
                  width="full"
                  onClick={() => {
                    Router.back();
                  }}
                >
                  <ButtonText>Save and add another</ButtonText>
                </Button>
              </div>
              <div>
                <Button variant="primaryPrimaryTwo500" width="full">
                  <ButtonText>Save Changes</ButtonText>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NewEvent;
