import { useSession } from "next-auth/react";
import Router from "next/router";
import { useEffect, useState } from "react";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import NavBar from "src/Candidate/organisms/NavBar";
import ButtonedNav from "src/Candidate/organisms/ButtonedNav";
import SelectBox from "src/Candidate/molecules/SelectBox";
import Pagination from "src/Candidate/organisms/Pagination";
import CrestEvent from "src/Candidate/organisms/CrestEvent";
import EventNotFound from "src/Candidate/atoms/Icons/EventNotFound";
import SearchBox from "src/Candidate/molecules/SearchBox";
import {
  getEvents,
  getUpcomingEvents,
  getPopularEvents,
} from "../../api/events/candidate";

import {
  LoginProps,
  IUserEvent,
} from "../../../services/dataTypeDefinition.type";

function AllEvents(props: LoginProps): JSX.Element {
  const { data: session } = useSession();
  const [token, setToken] = useState<string>("");
  const email = session?.user.user.token.token.email;
  const { userData } = props;
  const { status } = useSession();
  const [pageClicks, setPageClicks] = useState(0);
  const [sortValue, setSortValue] = useState<string>("most");
  const [activeNavBar, setActiveNavBar] = useState<any>("All-Events");

  // Event Categories variable definitions
  const [chosenCategory, setChosenCategory] = useState("Popular");
  const [sortList, setSortList] = useState(["", ""]);

  /* Event Results */
  const [allEvents, setAllEvents] = useState<any>([]);
  const [allEventsBackup, setAllEventsBackup] = useState<any>([]);
  const [searchTerm, setSearchTerm] = useState("");

  /* Variables for setting up the number of events to display at a time (pagination) */
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  // console.log("TESTING DATA",session)

  useEffect(() => {
    const sessionToken = session?.user.user.token.token.userData.data[0].token;
    if (sessionToken && token === "") {
      setToken(sessionToken);
    }
  }, [session]);

  // useEffect(() => {
  //   if(session?.user.user.token.token.isFirstTime){
  //   //  Router.replace("/candidate/change-password");
  //   }
  // },[status]);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  useEffect(() => {
    if (chosenCategory.toLowerCase() === "popular") {
      setSortList(["Newest First", "Most Popular", "Least Popular"]);
    } else {
      setSortList(["Newest First", "Oldest First", "A-Z", "Z-A"]);
    }
  }, [chosenCategory]);

  /* Get events based on mode */
  useEffect(() => {
    if (
      chosenCategory.toLowerCase() === "live" ||
      chosenCategory.toLowerCase() === "closed"
    ) {
      if (token !== "") {
        getEvents(chosenCategory, token).then((response: any) => {
          if (response?.status === 200) {
            setAllEvents(response.data.data[0]);
            setAllEventsBackup(response.data.data[0]);
          }
        });
      }
    }
    if (chosenCategory.toLowerCase() === "upcoming") {
      if (token !== "") {
        getUpcomingEvents(token).then((response: any) => {
          if (response?.status === 200) {
            setAllEvents(response.data.data[0]);
            setAllEventsBackup(response.data.data[0]);
          }
        });
      }
    }
    if (chosenCategory.toLowerCase() === "popular") {
      if (token !== "") {
        getPopularEvents(token, "most").then((response: any) => {
          console.log("Print Popular: ", response);
          if (response?.status === 200) {
            setAllEvents(response.data.data[0]);
            setAllEventsBackup(response.data.data[0]);
          }
        });
      }
    }
  }, [chosenCategory, pageClicks]);

  useEffect(() => {
    if (chosenCategory.toLowerCase() === "popular") {
      if (token !== "") {
        getPopularEvents(token, "most").then((response: any) => {
          if (response?.status === 200) {
            setAllEvents(response.data.data[0]);
            setAllEventsBackup(response.data.data[0]);
          }
        });
      }
    }
  }, [token, chosenCategory]);

  useEffect(() => {
    // .console.log("sortvalue", sortValue);
    if (chosenCategory.toLowerCase() === "popular") {
      getPopularEvents(token, sortValue.toLowerCase()).then((response: any) => {
        if (response?.status === 200) {
          setAllEvents(response?.data.data[0]);
        }
      });
    }

    if (sortValue === "A-Z") {
      const sortedItems = [...allEvents].sort((a, b) =>
        a.event.name.localeCompare(b.event.name)
      );
      setAllEvents(sortedItems);
    }

    if (sortValue === "Z-A") {
      const sortedItems = [...allEvents].sort((a, b) =>
        b.event.name.localeCompare(a.event.name)
      );
      setAllEvents(sortedItems);
    }

    if (sortValue.toLowerCase() === "oldest first") {
      const sortedEvents = [...allEvents].sort(
        (a, b) =>
          new Date(b.event.event_date).getTime() -
          new Date(a.event.event_date).getTime()
      );
      setAllEvents(sortedEvents);
    }

    if (sortValue.toLowerCase() === "newest first") {
      const sortedEvents = [...allEvents].sort(
        (a, b) =>
          new Date(a.event.event_date).getTime() -
          new Date(b.event.event_date).getTime()
      );
      setAllEvents(sortedEvents);
    }
  }, [sortValue]);

  function searchEvent(searchTermArg: string) {
    const sortedEvents: Array<object> = [];
    if (allEvents.length > 0) {
      for (let i = 0; i < allEvents.length; i += 1) {
        const eventName: string = allEvents[i].event.name.toLowerCase();
        if (eventName.includes(searchTermArg.toLowerCase())) {
          sortedEvents.push(allEvents[i]);
        }
      }
    }
    setAllEvents(sortedEvents);
  }

  useEffect(() => {
    setAllEvents(allEventsBackup);
    searchEvent(searchTerm);
    if (searchTerm.length < 2) {
      setAllEvents(allEventsBackup);
    }
  }, [searchTerm]);

  if (status === "authenticated" && token !== "") {
    return (
      <AppLayout pageTitle="Events" userData={userData} title="All Events">
        <div className="py-2">
          <div className="w-full flex phone:flex-col phone:gap-y-2 justify-between py-6">
            <div className="phone:text-2xl tablet:self-center laptop:self-center desktop:self-center plasma:self-center text-4xl font-medium">
              Events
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
          <div className=" pb-12 rounded bg-crest-white pt-6">
            <NavBar
              navBarItems={["All-Events", "Saved-Events"]}
              activeItem={activeNavBar}
              passActiveItemToParent={setActiveNavBar}
              pageUrl="/candidate/events"
            />

            {activeNavBar === "All-Events" ? (
              <div className="">
                <div className="py-6 px-4 border-b ">
                  <div className="laptop:hidden desktop:hidden tablet:hidden plasma:hidden">
                    <div className="w-2/4 border rounded ">
                      <SelectBox
                        height={12}
                        selectOptions={[
                          "Popular",
                          "Upcoming",
                          "Live",
                          "Closed",
                        ]}
                        getInputedValue={setChosenCategory}
                      />
                    </div>
                  </div>
                  <div className=" px-4 phone:hidden flex gap-x-2">
                    <div className="w-screen no-scrollbar overflow-x-scroll">
                      <ButtonedNav
                        selectOptions={[
                          "Popular",
                          "Upcoming",
                          "Live",
                          "Closed",
                        ]}
                        getSelectedButton={setChosenCategory}
                        buttonSize={"large"}
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full p-4 flex justify-between border-b">
                  <div className="self-center text-base text-crest-orange100">
                    {chosenCategory}{" "}
                    <span className="text-crest-deepOrange font-bold">
                      ({allEvents?.length})
                    </span>
                  </div>
                  <div>
                    <SelectBox
                      height={12}
                      offBorder={false}
                      selectOptions={sortList}
                      getInputedValue={setSortValue}
                    />
                  </div>
                </div>

                <div className="w-full h-auto no-scrollbar  p-2 grid grid-cols-4 phone:grid-cols-1  tablet:grid-cols-3 gap-x-2 phone:gap-x-0  gap-y-4">
                  {allEvents?.map((appEvent: IUserEvent, index: number) =>
                    index >= (currentPage - 1) * itemsPerPage &&
                    index < itemsPerPage * currentPage ? (
                      <div
                        className="w-full"
                        onClick={() => {
                          let clicks = pageClicks;
                          clicks = pageClicks + 1;
                          setPageClicks(clicks);
                        }}
                        onKeyDown={() => {
                          let clicks = pageClicks;
                          clicks = pageClicks + 1;
                          setPageClicks(clicks);
                        }}
                        role="button"
                        tabIndex={0}
                      >
                        <CrestEvent
                          id={appEvent.event.id}
                          mode={appEvent.event.mode}
                          name={appEvent.event.name}
                          hostName={appEvent.event.host.name}
                          description={appEvent.event.description}
                          eventDate={appEvent.event.event_date}
                          token={token}
                          saved={appEvent.saved}
                          reserved={appEvent.reserved}
                          meetingLink={appEvent.event.meeting_link}
                          thumbnailLink={appEvent.event.thumbnail_link}
                          videoLink={appEvent.event.video_link}
                          searchActivated={() => {}}
                          userEmail={email}
                          userToken={token}
                        />
                      </div>
                    ) : null
                  )}
                </div>
                {allEvents?.length < 1 ? (
                  <div className="w-full flex py-16">
                    <EventNotFound message={`No ${chosenCategory} Event`} />
                  </div>
                ) : (
                  ""
                )}

                <div className="mt-8 w-full h-full px-2 flex gap-x-6 phone:gap-x-0 flex-row-reverse phone:justify-between">
                  <div>
                    <Pagination
                      listOfItems={allEvents !== undefined ? allEvents : []}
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
          <div />
        </div>
      </AppLayout>
    );
  }
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default AllEvents;
