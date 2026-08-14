import { useEffect, useState } from "react";
import Router from "next/router";
import Script from "next/script";
import {
  deleteEvent,
  getAllTenantEvents,
  searchTenantsEvent,
} from "src/pages/api/events/admin";
import Button from "src/Admin/atoms/Button";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import Navigation from "src/Admin/organisms/Navigation";
import NewEvent from "src/Admin/organisms/NewEvent";
import Pagination from "src/SharedComponents/molecules/Pagination";
import { IEvent } from "src/SharedComponents/TypeDefinition/ObjectTypes";
import CheckBox from "src/SharedComponents/atoms/CheckBox";
import EmptyStateCalendarIcon from "src/SharedComponents/atoms/EmptyStateCalendarIcon";
import Moment from "react-moment";
import ButtonTrashIcon from "src/SharedComponents/atoms/ButtonTrashIcon";
import ButtonEditIcon from "src/SharedComponents/atoms/ButtonEditIcon";
import { useSession } from "next-auth/react";
import Delete from "src/SharedComponents/atoms/delete";
import { IEventSummary } from "src/services/dataTypeDefinition.type";
import NewModal from "@/sharedComponents/molecules/NewModal/NewModal";
import Backdrop from "@/admin/molecules/Backdrop";
import Modal from "src/Candidate/molecules/Modal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Edit from "@/sharedComponents/atoms/Edit";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox/MainSearchBox";
import SearchIcon from "@/sharedComponents/atoms/SearchIcon";
import { tawkLink } from "src/services/connection";

function AllEvents(): JSX.Element {
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const [summaryModalToShow, setSummaryModalToShow] = useState<IEventSummary>();
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showConfirmBulkDelete, setShowConfirmBulkDelete] =
    useState<boolean>(false);
  const [lengthOfEventIdsToDelete, setLengthOfEventIdsToDelete] =
    useState<number>(0);
  const [eventToDelete, setEventToDelete] = useState<any>("");
  const [eventIdsToDelete, setEventIdsTodelete] = useState<number[]>([]);
  const [selectAllEvents, setSelectAllEvents] = useState<any>("");
  const [checkBoxValue, setCheckBoxValue] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [showCreateEventForm, setShowCreateEventForm] =
    useState<boolean>(false);
  const [allEvents, setAllEvents] = useState<any>(["empty"]);
  const [showEventSummaryModal, setShowEventSummaryModal] =
    useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    if (selectAllEvents[0] === "checkAllEventsDesktop" && selectAllEvents[1]) {
      setCheckBoxValue(true);
    } else {
      setCheckBoxValue(false);
    }
  }, [selectAllEvents]);

  console.log(eventToDelete, setEventIdsTodelete, setShowCreateEventForm);

  // Form data definitions

  useEffect(() => {
    if (token) {
      getAllTenantEvents(token).then((response: any) => {
        if (response?.status === 200) {
          setAllEvents(response.data.data[0]);
        }
      });
    }
  }, [token]);

  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && token) {
      if (searchTerm.length > 2) {
        searchTenantsEvent(token, searchTerm).then((response) => {
          setAllEvents(response.data.data[0]);
        });
      } else {
        getAllTenantEvents(token).then((response: any) => {
          if (response?.status === 200) {
            setAllEvents(response.data.data[0]);
          }
        });
      }
    }
  }, [searchTerm]);

  const subNavigationItems: any = ["all-events", "hosts"];
  const breadCrumbs: any = ["Home", "Events Management", "All Events"];

  return (
    <Navigation
      activeNavigationPaneItem={"events"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="all-events"
      breadCrumbs={breadCrumbs}
      title="Events: All Events - Admin"
    >
      <div className="w-full h-screen bg-white200 mt-6 px-4 h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)]">
        <Script strategy="lazyOnload" src={tawkLink} />
        {showCreateEventForm ? (
          <div className="">
            <NewEvent />
          </div>
        ) : allEvents[0] === "empty" ? (
          <LoadingState />
        ) : allEvents.length < 1 && searchTerm.length < 1 ? (
          <div className="flex place-contnet-center bg-white h-auto rounded-lg">
            <div className="w-full py-24 space-y-6  text-center text-white900">
              <div className="w-full flex place-content-center">
                <div>
                  <EmptyStateCalendarIcon />
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-2xl font-bold">
                  Create an Event To Get Started
                </div>
                <div className="text-sm font-normal text-white700">
                  Please create an event
                </div>
                <div>
                  <Button
                    variant="primaryPrimaryTwo500"
                    onClick={() => {
                      // setShowCreateEventForm(true);
                      Router.push({
                        pathname: "/admin-portal/events/create-event",
                      });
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
          </div>
        ) : (
          <div className="w-full h-auto bg-white200 space-y-4 ">
            <div className="w-full flex flex-row phone:flex-col gap-y-0 phone:gap-y-5 justify-between">
              <div className="w-[325px] phone:w-full">
                <MainSearchBox
                  placeholder="Search Events"
                  retrieveSearchTerm={setSearchTerm}
                />
              </div>
              <div className="w-[164px] phone:w-full">
                <Button
                  id="addNewEventButton"
                  variant="primaryBlue500"
                  width="full"
                  onClick={() => {
                    Router.push({
                      pathname: "/admin-portal/events/create-event",
                    });
                  }}
                >
                  <div className="w-full flex gap-x-1.5 place-content-center">
                    <div>+</div>
                    <div>
                      <ButtonText>Add New Event</ButtonText>
                    </div>
                  </div>
                </Button>
              </div>
            </div>

            <div className="h-auto bg-white px-2 py-4 rounded-lg space-y-4">
              <div className="flex justify-between">
                <div className="self-center">
                  {checkBoxValue ? allEvents.length : eventIdsToDelete.length}{" "}
                  of {allEvents.length} selected
                </div>
                <div
                  className={
                    checkBoxValue || lengthOfEventIdsToDelete > 0
                      ? "self-center"
                      : "pointer-events-none opacity-10"
                  }
                >
                  <Button
                    variant="primaryRed500"
                    onClick={() => {
                      setShowConfirmBulkDelete(true);
                    }}
                  >
                    <ButtonText>Delete</ButtonText>
                  </Button>
                </div>
              </div>
              <div className="tablet:hidden desktop:hidden laptop:hidden plasma:hidden">
                {searchTerm.length > 2 && allEvents.length < 1 ? (
                  ""
                ) : (
                  <div className="py-2 px-4 bg-[#f9fafb] border-b flex justify-between font-bold text-xs text-black900">
                    <div className="flex self-center gap-x-2">
                      <CheckBox
                        id={"checkAllEventsDesktop"}
                        state="default"
                        checked={false}
                        getCheckedElement={setSelectAllEvents}
                      />
                      <div className="self-center">Event Title</div>
                    </div>
                  </div>
                )}

                {/* Check if search was initiated */}
                {searchTerm.length > 2 ? (
                  allEvents.length < 1 ? (
                    <div className="w-full h-3/5">
                      <div className="w-full h-full mt-8 flex place-content-center ">
                        <div className=" self-center">
                          <SearchIcon usage="Page" />
                        </div>
                      </div>
                      <div className="text-center text-black500">
                        No search results for the event specified
                      </div>
                    </div>
                  ) : (
                    <div>
                      {allEvents.map((eachEvent: IEvent) => (
                        <div className="flex justify-between border-b px-4 pb-4  py-4 underline text-primaryTwo500">
                          <div className="flex gap-x-2 self-center ">
                            <div>
                              <CheckBox
                                id={eachEvent?.id?.toString()}
                                state="default"
                                checked={checkBoxValue}
                                getCheckedElement={() => {
                                  let found = false;
                                  let elementPosition = 0;
                                  for (
                                    let i = 0;
                                    i < eventIdsToDelete.length;
                                    i += 1
                                  ) {
                                    if (eventIdsToDelete[i] === eachEvent.id) {
                                      found = true;
                                      elementPosition = i;
                                    }
                                  }
                                  if (found) {
                                    eventIdsToDelete.splice(elementPosition, 1);
                                    setLengthOfEventIdsToDelete(
                                      lengthOfEventIdsToDelete - 1
                                    );
                                  }
                                  if (!found) {
                                    eventIdsToDelete.push(eachEvent.id);
                                    setLengthOfEventIdsToDelete(
                                      lengthOfEventIdsToDelete + 1
                                    );
                                  }
                                }}
                              />
                            </div>
                            <div
                              tabIndex={0}
                              role="button"
                              onKeyDown={() => {}}
                              onClick={() => {
                                setSummaryModalToShow({
                                  hostName: eachEvent.host.name,
                                  eventDate: eachEvent.event_date,
                                  eventTitle: eachEvent.name,
                                  eventId: eachEvent.id.toString(),
                                });
                                setShowEventSummaryModal(true);
                              }}
                              className="self-center"
                            >
                              {eachEvent.name}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  <div>
                    {allEvents
                      .slice(
                        (currentPage - 1) * itemsPerPage,
                        currentPage * itemsPerPage
                      )
                      .map((eachEvent: IEvent) => (
                        <div className="flex justify-between border-b px-4 pb-4  py-4">
                          <div className="flex gap-x-2 self-center ">
                            <div>
                              <CheckBox
                                id={eachEvent?.id?.toString()}
                                state="default"
                                checked={checkBoxValue}
                                getCheckedElement={() => {
                                  let found = false;
                                  let elementPosition = 0;
                                  for (
                                    let i = 0;
                                    i < eventIdsToDelete.length;
                                    i += 1
                                  ) {
                                    if (eventIdsToDelete[i] === eachEvent.id) {
                                      found = true;
                                      elementPosition = i;
                                    }
                                  }
                                  if (found) {
                                    eventIdsToDelete.splice(elementPosition, 1);
                                    setLengthOfEventIdsToDelete(
                                      lengthOfEventIdsToDelete - 1
                                    );
                                  }
                                  if (!found) {
                                    eventIdsToDelete.push(eachEvent.id);
                                    setLengthOfEventIdsToDelete(
                                      lengthOfEventIdsToDelete + 1
                                    );
                                  }
                                }}
                              />
                            </div>
                            <div
                              tabIndex={0}
                              role="button"
                              onKeyDown={() => {}}
                              onClick={() => {
                                setSummaryModalToShow({
                                  hostName: eachEvent.host.name,
                                  eventDate: eachEvent.event_date,
                                  eventTitle: eachEvent.name,
                                  eventId: eachEvent.id.toString(),
                                });
                                setShowEventSummaryModal(true);
                              }}
                              className="self-center text-primaryTwo500 underline"
                            >
                              {eachEvent.name}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
              <div>
                <div className="phone:hidden ">
                  {searchTerm.length > 2 && allEvents.length < 1 ? (
                    ""
                  ) : (
                    <div className="py-2  px-3 bg-[#f9fafb]  border-b rounded-t flex justify-between font-bold text-xs text-black900 ">
                      <div className="w-full flex self-center gap-x-2">
                        <div className="w-1/12">
                          <CheckBox
                            id={"checkAllEventsDesktop"}
                            checked={false}
                            getCheckedElement={setSelectAllEvents}
                            state="default"
                          />
                        </div>
                        <div className="w-4/12 self-center">EVENT TITLE</div>
                        <div className="w-3/12 self-center">HOST</div>
                        <div className="w-3/12 self-center">DATE CREATED</div>
                        <div className="w-1/12 self-center">ACTION</div>
                      </div>
                    </div>
                  )}

                  <div>
                    {/* Check if search was initiated */}
                    {searchTerm.length > 2 ? (
                      allEvents.length < 1 ? (
                        <div className="w-full h-3/5">
                          <div className="w-full h-full mt-8 flex place-content-center ">
                            <div className=" self-center">
                              <SearchIcon usage="Page" />
                            </div>
                          </div>
                          <div className="text-center text-black500">
                            No search results for the event specified
                          </div>
                        </div>
                      ) : (
                        <div>
                          {allEvents.map((eachEvent: any, index: number) => (
                            <div className="webSearchedEvent flex justify-between border py-2 px-3">
                              <div className="w-full flex gap-x-2 self-center">
                                <div className="w-1/12 self-center">
                                  <CheckBox
                                    id={eachEvent?.id?.toString()}
                                    state="default"
                                    checked={checkBoxValue}
                                    getCheckedElement={() => {
                                      let found = false;
                                      let elementPosition = 0;
                                      for (
                                        let i = 0;
                                        i < eventIdsToDelete.length;
                                        i += 1
                                      ) {
                                        if (
                                          eventIdsToDelete[i] === eachEvent.id
                                        ) {
                                          found = true;
                                          elementPosition = i;
                                        }
                                      }
                                      if (found) {
                                        eventIdsToDelete.splice(
                                          elementPosition,
                                          1
                                        );
                                        setLengthOfEventIdsToDelete(
                                          lengthOfEventIdsToDelete - 1
                                        );
                                      }
                                      if (!found) {
                                        eventIdsToDelete.push(eachEvent.id);
                                        setLengthOfEventIdsToDelete(
                                          lengthOfEventIdsToDelete + 1
                                        );
                                      }
                                    }}
                                  />
                                </div>
                                <div
                                  id={`searchedEvent${index + 1}`}
                                  className="w-4/12 self-center hover:text-blue500 hover:underline"
                                >
                                  {eachEvent.name}
                                </div>
                                <div className="w-3/12 self-center">
                                  {eachEvent.host.name}
                                </div>
                                <div className="w-3/12 self-center">
                                  <Moment format="D/M/yy">
                                    {eachEvent.creation_date}
                                  </Moment>
                                </div>
                                <div className="w-1/12 flex gap-x-2 self-center">
                                  <div
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {}}
                                    onClick={() => {
                                      Router.push({
                                        pathname:
                                          "/admin-portal/events/all-events/event-details",
                                        query: {
                                          eventId: eachEvent.id,
                                        },
                                      });
                                    }}
                                  >
                                    <Edit />
                                  </div>
                                  <div
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {}}
                                    onClick={() => {
                                      setEventToDelete(eachEvent.id);
                                      setShowConfirmDelete(true);
                                    }}
                                  >
                                    <Delete usage="Page" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    ) : (
                      <div>
                        {allEvents
                          .slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                          )
                          .map((eachEvent: any, index: number) => (
                            <div className="webExistingEvent flex justify-between border py-2 px-3">
                              <div className="w-full flex gap-x-2 self-center">
                                <div className="w-1/12 self-center">
                                  <CheckBox
                                    id={eachEvent?.id?.toString()}
                                    state="default"
                                    checked={checkBoxValue}
                                    getCheckedElement={() => {
                                      let found = false;
                                      let elementPosition = 0;
                                      for (
                                        let i = 0;
                                        i < eventIdsToDelete.length;
                                        i += 1
                                      ) {
                                        if (
                                          eventIdsToDelete[i] === eachEvent.id
                                        ) {
                                          found = true;
                                          elementPosition = i;
                                        }
                                      }
                                      if (found) {
                                        eventIdsToDelete.splice(
                                          elementPosition,
                                          1
                                        );
                                        setLengthOfEventIdsToDelete(
                                          lengthOfEventIdsToDelete - 1
                                        );
                                      }
                                      if (!found) {
                                        eventIdsToDelete.push(eachEvent.id);
                                        setLengthOfEventIdsToDelete(
                                          lengthOfEventIdsToDelete + 1
                                        );
                                      }
                                    }}
                                  />
                                </div>
                                <div
                                  id={`webEvent${index + 1}`}
                                  className="w-4/12 self-center hover:text-blue500 hover:underline"
                                  tabIndex={0}
                                  role="button"
                                  onKeyDown={() => {}}
                                  onClick={() => {
                                    Router.push({
                                      pathname:
                                        "/admin-portal/events/all-events/event-details",
                                      query: {
                                        eventId: eachEvent.id,
                                      },
                                    });
                                  }}
                                >
                                  {eachEvent.name}
                                </div>
                                <div className="w-3/12 self-center">
                                  {eachEvent.host.name}
                                </div>
                                <div className="w-3/12 self-center">
                                  <Moment format="D/M/yy">
                                    {eachEvent.creation_date}
                                  </Moment>
                                </div>
                                <div className="w-1/12 flex gap-x-2 self-center">
                                  <div
                                    id={`pencilIcon${index}`}
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {}}
                                    onClick={() => {
                                      Router.push({
                                        pathname:
                                          "/admin-portal/events/all-events/event-details",
                                        query: {
                                          eventId: eachEvent.id,
                                        },
                                      });
                                    }}
                                  >
                                    <Edit />
                                  </div>
                                  <div
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {}}
                                    onClick={() => {
                                      setEventToDelete(eachEvent.id);
                                      setShowConfirmDelete(true);
                                    }}
                                  >
                                    <Delete usage="Page" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div id="numberOfEvents" className="w-full text-center font-bold">
                {allEvents.length} Events
              </div>
              <div className="w-full flex gap-x-4 place-content-center">
                <Pagination
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPage}
                  listOfItems={allEvents}
                  setCurrentPage={(page) => {
                    setCurrentPage(page);
                  }}
                  setItemsPerPage={(n) => {
                    setItemsPerPage(n);
                    setCurrentPage(1);
                  }}
                  loadUserOption={() => {}}
                />
              </div>
            </div>
          </div>
        )}
        {/* Modals for the page */}
        <div className={showEventSummaryModal ? "" : "hidden"}>
          <Backdrop>
            <NewModal
              modalHeading={summaryModalToShow?.eventTitle || ""}
              showModal={showEventSummaryModal}
              setShowModal={setShowEventSummaryModal}
            >
              <div>
                <div className="px-4 space-y-4 pb-6">
                  <div className="flex gap-x-3 text-sm mt-3 font-normal text-black500">
                    <div className="self-center">Host:</div>
                    <div className="self-center text-base font-medium text-black800">
                      {summaryModalToShow?.hostName}
                    </div>
                  </div>
                  <div className="flex gap-x-2 text-sm font-normal text-black500">
                    <div className="self-center">Date Created:</div>
                    <div className="self-center text-base font-medium text-black800">
                      <Moment format="D/M/yy">
                        {summaryModalToShow?.eventDate}
                      </Moment>
                    </div>
                  </div>
                </div>
                <div className="border-t">
                  <div className="flex gap-x-4 justify-between px-4 py-4">
                    <div className="w-full">
                      <Button
                        variant="secondaryRed500"
                        width="full"
                        onClick={() => {
                          setShowConfirmDelete(false);
                          if (token) {
                            deleteEvent(
                              token,
                              summaryModalToShow?.eventId
                            ).then((response: any) => {
                              setShowLoading(true);
                              if (response?.data?.code === 200) {
                                setShowLoading(false);
                                setShowDeleteModal(true);
                                setTimeout(() => {
                                  setShowDeleteModal(false);
                                }, 1000);
                              }
                            });
                          }
                        }}
                      >
                        <div className="w-full flex  place-content-center">
                          <div className="self-center">
                            <ButtonTrashIcon />
                          </div>
                          <div className="self-center">
                            <ButtonText>Delete</ButtonText>
                          </div>
                        </div>
                      </Button>
                    </div>
                    <div className="w-full">
                      <Button
                        variant="secondaryPrimaryTwo500"
                        width="full"
                        onClick={() => {
                          Router.push({
                            pathname:
                              "/admin-portal/events/all-events/event-details",
                            query: { eventId: summaryModalToShow?.eventId },
                          });
                        }}
                      >
                        <div className="w-full flex  place-content-center">
                          <div className="self-center">
                            <ButtonEditIcon />
                          </div>
                          <div className="self-center">Edit</div>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </NewModal>
          </Backdrop>
        </div>

        <div className="w-full">
          {showDeleteModal ? (
            <ProcessSuccessfulModal
              closeModal={() => {
                setShowDeleteModal(false);
              }}
              action="Deleted"
            />
          ) : null}
          <div className="">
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
                            deleteEvent(token, eventToDelete).then(
                              (response: any) => {
                                setShowEventSummaryModal(false);
                                if (response?.data?.code === 200) {
                                  setShowLoading(false);
                                  setShowDeleteModal(true);
                                  setShowEventSummaryModal(false);
                                  setTimeout(() => {
                                    setShowDeleteModal(false);
                                    Router.reload();
                                  }, 1000);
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
            <Modal
              isOpen={showConfirmBulkDelete}
              onClose={() => {
                setShowConfirmBulkDelete(false);
              }}
            >
              <div className="w-full">
                <div className="space-y-12 px-4">
                  <div className="w-full flex place-content-center ">
                    <div className="mt-8">
                      <Delete usage="Modal" />
                    </div>
                  </div>
                  <div className="w-full text-center space-y-4">
                    <div className="text-xl font-medium">
                      Are you sure you want to delete these events?
                    </div>
                    <div>
                      All the events you have selected and all information
                      related to each event will also be deleted
                    </div>
                  </div>

                  <div className="w-full flex gap-x-2 place-content-center">
                    <div>
                      <Button
                        variant="secondaryBlack500"
                        onClick={() => {
                          setShowConfirmBulkDelete(false);
                        }}
                      >
                        <ButtonText>No, Cancel</ButtonText>
                      </Button>
                    </div>
                    <div>
                      <Button
                        variant="primaryRed500"
                        onClick={() => {
                          setShowConfirmBulkDelete(false);
                          if (checkBoxValue) {
                            setShowLoading(true);
                            for (let i = 0; i < allEvents.length; i += 1) {
                              if (token !== undefined && token !== "") {
                                deleteEvent(token, allEvents[i].id).then(
                                  (response: any) => {
                                    if (response?.data?.code === 200) {
                                      setShowLoading(false);
                                    }
                                  }
                                );
                              }
                            }
                            setShowDeleteModal(true);
                            setTimeout(() => {
                              setShowDeleteModal(false);
                              Router.reload();
                            }, 2000);
                          }
                          if (!checkBoxValue && eventIdsToDelete.length > 0) {
                            for (
                              let i = 0;
                              i < eventIdsToDelete.length;
                              i += 1
                            ) {
                              if (token !== undefined && token !== "") {
                                deleteEvent(token, eventIdsToDelete[i]).then(
                                  (response: any) => {
                                    if (response?.data?.code === 200) {
                                      console.log("");
                                    }
                                  }
                                );
                              }
                            }
                            setShowDeleteModal(true);
                            setTimeout(() => {
                              setShowDeleteModal(false);
                              Router.reload();
                            }, 2000);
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

          {showLoading ? <LoadingState /> : null}
        </div>
      </div>
    </Navigation>
  );
}

export default AllEvents;
