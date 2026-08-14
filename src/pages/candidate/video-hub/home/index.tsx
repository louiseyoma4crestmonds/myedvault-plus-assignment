import React, { useState, useEffect, useRef } from "react";
import Router from "next/router";
import Image from "next/image";
import { useSession } from "next-auth/react";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import VideoCard from "src/Candidate/molecules/VideoCard";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import ContinueWatching from "src/Candidate/organisms/ContinueWatching";
import EmptyWatchHistory from "src/Candidate/atoms/Icons/EmptyWatchHistory";
import Pagination from "src/Candidate/organisms/Pagination";
import {
  getCourseVideos,
  getUsersVideos,
  searchTenantsVideos,
  sortUsersVideos,
  getAllTenantCategories,
  // filterVideos,
} from "src/pages/api/videoLibrary/index";
import VideoHubNavBar from "src/Candidate/organisms/VideoHubNavBar";
import SelectBox from "src/Candidate/molecules/SelectBox";
import ButtonedNav from "src/Candidate/organisms/ButtonedNav";

import { LoginProps } from "src/services/dataTypeDefinition.type";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox";
import NoSearchResult from "src/Candidate/atoms/Icons/NoSearchResult";
import rightHorizontalScroll from "../../../../../public/images/next.png";
import leftHorizontalScroll from "../../../../../public/images/previous.png";

function Home(props: LoginProps): JSX.Element {
  interface IUserVideos {
    id: number;
    isDisliked: boolean;
    isFavourite: boolean;
    isLiked: boolean;
    isSubbested: boolean;
    secondsWatched: number;
    status: string;
    user: { group: string; role: string };
    video: {
      experience_level: string;
      category: string;
      duration: string;
      free: boolean;
      id: number;
      likes: number;
      producer: string;
      source: string;
      thumbnail: string;
      title: string;
      totalViews: number;
    };
  }

  const { data: session } = useSession();
  const { status } = useSession();
  const categoryRef = useRef<HTMLDivElement>(null);
  const [atCategoryScrollEnd, setAtCategoryScrollEnd] = useState(false);
  const [atCategoryScrollStart, setAtCategoryScrollStart] = useState(true);
  const categoryItemRef: any = useRef(null);
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const email = session?.user.user.token.token.email;
  const [tenantCategories, setTenantCategories] = useState<any>(["empty"]);
  const [chosenCategory, setChosenCategory] = useState<string>("ALL");

  const [sortValue, setSortValue] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeNavBar, setActiveNavBar] = useState<any>("Videos");

  const { userData } = props;

  console.log(atCategoryScrollEnd, atCategoryScrollStart);

  /* Video Results */
  const [allVideos, setAllVideos] = useState<any>(["empty"]);
  // const [recommendedVideos, setRecommendedVideos] = useState<any>();
  // const [foundVideos, setFoundVideos] = useState<any>();
  // const [videosBeforeSearch, setVideosBeforeSearch] = useState([]);

  /* Variables for setting up the number of videos to display at a time (pagination) */
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  const handleCategoryHorizontalScroll = (direction: "left" | "right") => {
    /*
    categoryItemRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
    const el = categoryRef.current;
    if (!el) return;

    const scrollLeft = el.scrollLeft;
    const scrollRight = el.scroll;
    const clientWidth = el.clientWidth;
    const scrollWidth = el.scrollWidth;

    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 1;
    setAtCategoryScrollEnd(isAtEnd);
    */
    const el = categoryRef.current;
    if (!el) return;

    const scrollAmount = 150; // adjust as needed

    if (direction === "left") {
      el.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const checkScrollEnds = () => {
    const el = categoryRef.current;
    if (!el) return;

    setAtCategoryScrollStart(el.scrollLeft === 0);
    setAtCategoryScrollEnd(
      el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
    );
  };

  useEffect(() => {
    const el = categoryRef.current;
    if (!el) return;

    el.addEventListener("scroll", checkScrollEnds);
    checkScrollEnds();

    return () => el.removeEventListener("scroll", checkScrollEnds);
  }, []);

  useEffect(() => {
    if (chosenCategory === undefined) {
      setChosenCategory("ALL");
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  /* Get videos based on selected categories */
  useEffect(() => {
    if (token !== "" && token !== undefined) {
      getAllTenantCategories(token).then((response: any) => {
        setTenantCategories(response.data.data[0]);
      });
    }
  }, [token]);

  useEffect(() => {
    if (token === "") return;
    if (tenantCategories[0] !== "empty" && chosenCategory !== "ALL") {
      for (let i = 0; i < tenantCategories.length; i += 1) {
        if (tenantCategories[i].name === chosenCategory) {
          getCourseVideos(email, tenantCategories[i].id, token).then(
            (response: any) => {
              setAllVideos(response.data.data[0]);
            }
          );
        }
      }
    }
    if (chosenCategory === "ALL") {
      getUsersVideos(email, token).then((response: any) => {
        if (response.status === 200) {
          setAllVideos(response.data.data);
        }
      });
    }
  }, [chosenCategory, token]);

  /* Sort videos */
  useEffect(() => {
    if (token !== "" && token !== undefined) {
      if (sortValue !== "" && sortValue !== undefined) {
        sortUsersVideos(token, sortValue, chosenCategory).then(
          (response: any) => {
            if (response !== undefined) {
              if (response.status === 200) {
                setAllVideos(response.data.data);
              }
            }
          }
        );
      }
    }
  }, [sortValue]);

  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && token) {
      if (searchTerm.length > 2) {
        // setVideosBeforeSearch(allVideos);
        searchTenantsVideos(token, searchTerm).then((response) => {
          setAllVideos(response.data.data[0]);
        });
      } else {
        if (chosenCategory === "ALL") {
          getUsersVideos(email, token).then((response: any) => {
            if (response.status === 200) {
              setAllVideos(response.data.data);
            }
          });
        } else {
          for (let i = 0; i < tenantCategories.length; i += 1) {
            if (tenantCategories[i].name === chosenCategory) {
              getCourseVideos(email, tenantCategories[i].id, token).then(
                (response: any) => {
                  setAllVideos(response.data.data[0]);
                }
              );
            }
          }
        }
        console.log(" ");
      }
    }
  }, [searchTerm, token]);

  if (status === "authenticated") {
    return (
      <AppLayout
        userData={userData}
        pageTitle="Video Library"
        title="Video Library"
      >
        <div>
          <div className="flex justify-between py-4 phone:flex-col phone:gap-y-4">
            <div className="text-4xl font-medium">Video Library</div>
            <div className="phone:px-0 px-4">
              <MainSearchBox
                placeholder="Search for a video"
                retrieveSearchTerm={setSearchTerm}
              />
            </div>
          </div>

          {activeNavBar === "Videos" ? (
            <div className="border-b">
              <ContinueWatching userData={userData} />
            </div>
          ) : (
            ""
          )}

          <div className="w-full pb-12 rounded bg-crest-white pt-6 mt-8">
            <VideoHubNavBar
              navBarItems={["Videos", "Watch-History", "Favourites"]}
              activeItem={activeNavBar}
              passActiveItemToParent={setActiveNavBar}
            />

            {/* All videos screen / section */}
            {activeNavBar === "Videos" ? (
              <div className="">
                <div className="py-6 px-4 phone:hidden border-b flex gap-x-2">
                  <div
                    className="flex place-content-center rounded-full self-center"
                    onClick={() => {
                      handleCategoryHorizontalScroll("left");
                    }}
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      handleCategoryHorizontalScroll("left");
                    }}
                  >
                    <div className="self-center absolute  w-8 h-8 rounded-full">
                      <Image
                        className=""
                        src={leftHorizontalScroll}
                        height={32}
                        width={32}
                      />
                    </div>
                  </div>
                  <div
                    ref={categoryRef}
                    className="w-screen no-scrollbar overflow-x-scroll"
                  >
                    <ButtonedNav
                      horizontalScrollTarget={categoryItemRef}
                      selectOptions={tenantCategories.map(
                        (category: any) => category.name
                      )}
                      getSelectedButton={setChosenCategory}
                      buttonSize={"large"}
                    />
                  </div>
                  <div
                    className="flex place-content-center rounded-full self-center"
                    onClick={() => {
                      handleCategoryHorizontalScroll("right");
                    }}
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      handleCategoryHorizontalScroll("right");
                    }}
                  >
                    <div className="self-center absolute  w-8 h-8 rounded-full">
                      <Image
                        className=""
                        src={rightHorizontalScroll}
                        height={32}
                        width={32}
                      />
                    </div>
                  </div>
                </div>
                <div className=" phone:border-b p-4 space-y-4">
                  <div className="flex justify-between">
                    <div className="self-center">
                      <div className="laptop:hidden desktop:hidden plasma:hidden tablet:hidden">
                        <SelectBox
                          selectOptions={tenantCategories.map(
                            (category: any) => category.name
                          )}
                          height={12}
                          offBorder={false}
                          getInputedValue={setChosenCategory}
                        />
                      </div>
                    </div>

                    <div className="self-center laptop:hidden desktop:hidden plasma:hidden">
                      <SelectBox
                        height={12}
                        offBorder={false}
                        selectOptions={["Recent", "Trending", "Popular"]}
                        getInputedValue={setSortValue}
                      />
                    </div>
                  </div>
                  <div className="w-full  flex justify-between">
                    <div className="self-center text-base text-crest-orange100">
                      {chosenCategory}{" "}
                      <span className="text-crest-deepOrange font-bold">
                        ({allVideos[0] === "empty" ? 0 : allVideos?.length})
                      </span>
                    </div>
                    <div className="self-center phone:hidden tablet:hidden">
                      <SelectBox
                        height={12}
                        offBorder={false}
                        selectOptions={["Recent", "Trending", "Popular"]}
                        getInputedValue={setSortValue}
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full px-4 phone:px-2">
                  {allVideos[0] === "empty" ? (
                    <div className="w-full flex place-content-center">
                      {/* <LoadingSpinner /> */}
                    </div>
                  ) : allVideos.length < 1 ? (
                    <div className="w-full flex place-content-center">
                      {searchTerm.length > 2 ? (
                        <NoSearchResult />
                      ) : (
                        <EmptyWatchHistory />
                      )}
                    </div>
                  ) : (
                    <div className="mt-8 grid grid-cols-4 gap-x-4 phone:grid-cols-2 phone:gap-x-2 gap-y-4">
                      {allVideos?.map((userVideo: IUserVideos, index: number) =>
                        index >= (currentPage - 1) * itemsPerPage &&
                        index < itemsPerPage * currentPage ? (
                          <VideoCard
                            id={userVideo.id.toString()}
                            videoId={userVideo.video.id}
                            thumbnail={userVideo.video.thumbnail}
                            status={userVideo.status}
                            category={userVideo.video.category}
                            isFavourite={userVideo.isFavourite}
                            producer={userVideo.video.producer}
                            title={userVideo.video.title}
                            duration={userVideo.video.duration}
                            watchedSeconds={userVideo.secondsWatched}
                            likes={userVideo.video.likes}
                            views={userVideo.video.totalViews}
                            experienceLevel={userVideo.video.experience_level}
                            cardType="potrait"
                            selected={false}
                            getCheckedElement={() => {}}
                          />
                        ) : null
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-8 w-full h-full px-2 flex gap-x-6 phone:gap-x-0 flex-row-reverse phone:justify-between">
                  <div>
                    <Pagination
                      listOfItems={allVideos !== undefined ? allVideos : []}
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

  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default Home;
