import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import { getSessionDetails } from "src/pages/api/user";
import { getSavedEvents } from "src/pages/api/events/candidate/index";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import NavBar from "src/Candidate/organisms/NavBar";
import CrestEvent from "src/Candidate/organisms/CrestEvent";
import Pagination from "src/Candidate/organisms/Pagination";
import EventNotFound from "src/Candidate/atoms/Icons/EventNotFound";
import SearchBox from "src/Candidate/molecules/SearchBox";

import {
  LoginProps,
  IUserEvent,
} from "../../../services/dataTypeDefinition.type";

function SavedEvents(props: LoginProps): JSX.Element {
  // const router = useRouter();
  const { data: session } = useSession();
  const { status } = useSession();
  const [token, setToken] = useState<string>("");
  const email = session?.user.user.token.token.email;

  const [activeNavBar, setActiveNavBar] = useState<any>("Saved-Events");
  const [pageClicks, setPageClicks] = useState(0);
  const { userData } = props;
  const [savedEvents, setSavedEvents] = useState<any>([]);

  const [savedEventsBackup, setSavedEventsBackup] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");

  /* Variables for setting up the number of events to display at a time (pagination) */
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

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
      console.log(setSavedEventsBackup);
    }
  }, [status]);

  function searchEvent(searchTermArg: string) {
    const sortedEvents: Array<object> = [];
    if (savedEvents.length > 0) {
      for (let i = 0; i < savedEvents.length; i += 1) {
        const eventName: string = savedEvents[i].event.name.toLowerCase();
        if (eventName.includes(searchTermArg.toLowerCase())) {
          sortedEvents.push(savedEvents[i]);
        }
      }
    }
    setSavedEvents(sortedEvents);
  }

  useEffect(() => {
    if (token !== "") {
      getSavedEvents(token).then((res: any) => {
        console.log(res);
        if (res !== undefined) {
          setSavedEvents(res.data.data[0]);
          setSavedEventsBackup(res.data.data[0]);
        }
      });
    }
  });

  useEffect(() => {
    setSavedEvents(savedEventsBackup);
    searchEvent(searchTerm);
    if (searchTerm.length < 2) {
      setSavedEvents(savedEventsBackup);
    }
  }, [searchTerm]);

  return (
    <AppLayout
      userData={userData}
      pageTitle="Saved Events"
      title="Saved Events"
    >
      <div className="space-y-6">
        <div className="w-full flex phone:flex-col phone:gap-y-2 justify-between ">
          <div className="phone:text-2xl tablet:self-center laptop:self-center desktop:self-center plasma:self-center  font-bold text-3xl">
            Saved Events
          </div>
          <div>
            <SearchBox
              placeholder="Search Events"
              retrieveSearchTerm={setSearchTerm}
              searchEndpointUrl=""
              searchActivated={() => {}}
              setFoundSearchResults={() => {}}
            />
          </div>
        </div>
        <div className="w-full pb-12 rounded bg-crest-white pt-6">
          <NavBar
            navBarItems={["All-Events", "Saved-Events"]}
            activeItem={"Saved-Events"}
            passActiveItemToParent={setActiveNavBar}
            pageUrl="/candidate/events"
          />
          {activeNavBar === "Saved-Events" ? (
            <div>
              <div className="w-full p-4 flex justify-between border-b">
                <div className="self-center text-base text-crest-orange100">
                  {"Saved Events"}{" "}
                  <span className="text-crest-deepOrange font-bold">
                    ({savedEvents?.length})
                  </span>
                </div>
              </div>

              <div className="p-2 mt-4 grid grid-cols-4 phone:grid-cols-1  tablet:grid-cols-3 gap-x-2 phone:gap-x-0  gap-y-4">
                {savedEvents?.map((appEvent: IUserEvent, index: number) =>
                  index >= (currentPage - 1) * itemsPerPage &&
                  index < itemsPerPage * currentPage ? (
                    <div
                      onClick={() => {
                        let clicks = pageClicks;
                        clicks = pageClicks + 1;
                        setPageClicks(clicks);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={() => {
                        let clicks = pageClicks;
                        clicks = pageClicks + 1;
                        setPageClicks(clicks);
                      }}
                    >
                      <CrestEvent
                        id={appEvent.event.id}
                        mode={appEvent.event.mode}
                        name={appEvent.event.name}
                        hostName={appEvent.event.host.name}
                        description={appEvent.event.description}
                        eventDate={appEvent.event.event_date}
                        saved={appEvent.saved}
                        token={token}
                        reserved={appEvent.reserved}
                        meetingLink={appEvent.event.meeting_link}
                        videoLink={appEvent.event.video_link}
                        searchActivated={() => {}}
                        userEmail={email}
                        userToken={token}
                      />
                    </div>
                  ) : null
                )}
              </div>
              {savedEvents?.length < 1 ? (
                <div className="w-full flex py-16">
                  <EventNotFound message="You have no saved event" />
                </div>
              ) : (
                ""
              )}

              <div className="mt-8 w-full h-full px-2 flex gap-x-6 phone:gap-x-0 flex-row-reverse phone:justify-between">
                <div>
                  <Pagination
                    listOfItems={savedEvents !== undefined ? savedEvents : []}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    setItemsPerPage={setItemsPerPage}
                  />
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default SavedEvents;
