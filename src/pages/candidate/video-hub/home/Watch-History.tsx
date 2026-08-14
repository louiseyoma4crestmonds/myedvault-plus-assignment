import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import VideoCard from "src/Candidate/molecules/VideoCard";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import EmptyWatchHistory from "src/Candidate/atoms/Icons/EmptyWatchHistory";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import Pagination from "@/sharedComponents/molecules/Pagination";
import {
  getUsersWatchHistory,
  updateUserVideoList,
  searchTenantsVideos,
} from "src/pages/api/videoLibrary";
import VideoHubNavBar from "src/Candidate/organisms/VideoHubNavBar";
import Button from "src/Candidate/atoms/Button";

import { LoginProps } from "src/services/dataTypeDefinition.type";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox";
import NoSearchResult from "src/Candidate/atoms/Icons/NoSearchResult";

function WatchHistory(props: LoginProps): JSX.Element {
  interface IUserVideos {
    id: number;
    isDisliked: boolean;
    isFavourite: boolean;
    isLiked: boolean;
    isSubbested: boolean;
    timeLeft: number;
    progress: number;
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

  const { data: session, status } = useSession();

  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const email =
    session?.user.user.token.token.userData.data[0].user.email ?? "";

  const [activeNavBar, setActiveNavBar] = useState<any>("Watch-History");

  const { userData } = props;

  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchedVideos, setSearchedVideos] = useState<any>(["empty"]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  useEffect(() => {
    if (token !== "") {
      try {
        updateUserVideoList(email, token);
      } catch (error) {
        Router.push({ pathname: "/admin-portal/onboarding/sign-in" });
      }
    }
  }, [token]);

  const [watchHistory, setWatchHistory] = useState<any>(["empty"]);
  const [completedWatched, setCompletedWatched] = useState(0);
  const [inprogressWatched, setInprogressWatched] = useState(0);
  const [watchFilter, setWatchFilter] = useState<
    "all" | "completed" | "inprogress"
  >("all");

  useEffect(() => {
    if (token !== "" && activeNavBar === "Watch-History") {
      getUsersWatchHistory(email, token).then((res: any) => {
        if (res !== undefined) {
          setWatchHistory(res.data.data[0]);
          setCompletedWatched(res.data.data[1].completed);
          setInprogressWatched(res.data.data[1].inprogress);
        }
      });
    }
  }, [token, activeNavBar]);

  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && token) {
      if (searchTerm.length > 2) {
        searchTenantsVideos(token, searchTerm).then((response) => {
          setSearchedVideos(response.data.data[0]);
        });
      }
    }
  }, [searchTerm]);

  const filteredHistory =
    watchHistory[0] === "empty" || watchHistory.length < 1
      ? watchHistory
      : watchFilter === "completed"
      ? watchHistory.filter((v: IUserVideos) => v.status === "completed")
      : watchFilter === "inprogress"
      ? watchHistory.filter((v: IUserVideos) => v.status !== "completed")
      : watchHistory;

  if (status !== "authenticated") {
    return (
      <div className="flex w-full h-screen justify-center items-center">
        <LoadingState />
      </div>
    );
  }

  return (
    <AppLayout
      userData={userData}
      pageTitle="Video Library"
      title="Watch History"
    >
      <div className="space-y-6">
        <div className="flex justify-between py-4 phone:flex-col phone:gap-y-4">
          <div className=" text-3xl font-bold">Video Library</div>
          <div className="phone:px-0 px-4">
            <MainSearchBox
              placeholder="Search for a video"
              retrieveSearchTerm={setSearchTerm}
            />
          </div>
        </div>
        {searchTerm.length > 2 ? (
          <div className="bg-crest-white rounded-lg p-2 phone:px-2 py-4">
            {searchedVideos[0] === "empty" || searchedVideos.length < 1 ? (
              <div className="flex place-content-center py-12">
                <NoSearchResult />
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-4 gap-x-4 phone:grid-cols-2 phone:gap-x-2 gap-y-4">
                {searchedVideos.map((userVideo: IUserVideos, index: number) =>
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
        ) : (
          <div className="w-full pb-12 rounded bg-crest-white pt-6">
            <VideoHubNavBar
              navBarItems={["Videos", "Watch-History", "Favourites"]}
              activeItem={activeNavBar}
              passActiveItemToParent={setActiveNavBar}
            />

            {activeNavBar === "Watch-History" ? (
              <div className="">
                {watchHistory[0] === "empty" ? (
                  <div className="flex w-full h-64 justify-center items-center">
                    <LoadingState />
                  </div>
                ) : watchHistory.length < 1 ? (
                  <EmptyWatchHistory />
                ) : (
                  <div>
                    <div className="py-6 px-4 flex justify-between  border-b">
                      <div className="phone:w-full flex gap-x-4 phone:justify-between ">
                        <div
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {}}
                          onClick={() => {
                            setWatchFilter(
                              watchFilter === "completed" ? "all" : "completed"
                            );
                            setCurrentPage(1);
                          }}
                        >
                          <Button
                            variant={
                              watchFilter === "completed"
                                ? "primaryGreen500"
                                : "secondaryGreen500"
                            }
                            width="large"
                          >
                            <ButtonText>
                              Completed: {completedWatched}
                            </ButtonText>
                          </Button>
                        </div>
                        <div
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {}}
                          onClick={() => {
                            setWatchFilter(
                              watchFilter === "inprogress"
                                ? "all"
                                : "inprogress"
                            );
                            setCurrentPage(1);
                          }}
                        >
                          <Button
                            variant={
                              watchFilter === "inprogress"
                                ? "primaryPrimaryTwo500"
                                : "secondaryPrimaryTwo500"
                            }
                            width="large"
                          >
                            <ButtonText>
                              In Progress: {inprogressWatched}
                            </ButtonText>
                          </Button>
                        </div>
                      </div>
                    </div>
                    {filteredHistory.length === 0 ? (
                      <EmptyWatchHistory />
                    ) : (
                      <>
                        <div className=" phone:px-4 tablet:hidden laptop:hidden desktop:hidden plasma:hidden">
                          <div className="flex justify-between ">
                            <div className="py-9 text-black500">
                              Showing{" "}
                              {filteredHistory.length < 20 ? (
                                <span>1 - {filteredHistory.length}</span>
                              ) : (
                                <span>
                                  {itemsPerPage * currentPage - 19} -{" "}
                                  {itemsPerPage * currentPage}
                                </span>
                              )}
                              {"  "}of{"  "}
                              <span className="font-bold text-base text-black900 ">
                                {" "}
                                {filteredHistory.length} videos
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-4">
                          <div className="phone:w-full flex flex-col gap-y-4">
                            {filteredHistory?.map((video: IUserVideos) => (
                              <div>
                                <div className="laptop:hidden desktop:hidden plasma:hidden tablet:hidden">
                                  <VideoCard
                                    id={video.id.toString()}
                                    cardType="landscape"
                                    videoId={video.video.id}
                                    thumbnail={video.video.thumbnail}
                                    status={video.status}
                                    category={video.video.category}
                                    isFavourite={video.isFavourite}
                                    producer={video.video.producer}
                                    title={video.video.title}
                                    likes={video.video.likes}
                                    views={video.video.totalViews}
                                    duration={video.video.duration}
                                    progress={video.progress}
                                    progressHeight="4"
                                    progressWidth="100"
                                    timeLeft={
                                      video.timeLeft ? video.timeLeft : 0
                                    }
                                    experienceLevel={
                                      video.video.experience_level
                                    }
                                    selected={false}
                                    showCheckBox={false}
                                    showFavourite
                                    showRemoveIcon={false}
                                    getCheckedElement={() => {}}
                                  />
                                </div>
                                <div className="phone:hidden">
                                  <VideoCard
                                    id={video.id.toString()}
                                    cardType="stretched"
                                    videoId={video.video.id}
                                    thumbnail={video.video.thumbnail}
                                    status={video.status}
                                    category={video.video.category}
                                    isFavourite={video.isFavourite}
                                    producer={video.video.producer}
                                    title={video.video.title}
                                    likes={video.video.likes}
                                    views={video.video.totalViews}
                                    experienceLevel={
                                      video.video.experience_level
                                    }
                                    duration={video.video.duration}
                                    progress={video.progress}
                                    showCheckBox={false}
                                    selected={false}
                                    showFavourite
                                    showRemoveIcon={false}
                                    getCheckedElement={() => {}}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="mt-8 w-full h-full flex px-4 phone:place-content-center tablet:flex-row-reverse laptop:flex-row-reverse desktop:flex-row-reverse">
                          <div className="flex gap-x-4">
                            <div className="text-black500">
                              Showing{" "}
                              {filteredHistory.length < 20 ? (
                                <span>1 - {filteredHistory.length}</span>
                              ) : (
                                <span>
                                  {itemsPerPage * currentPage - 19} -{" "}
                                  {itemsPerPage * currentPage}
                                </span>
                              )}
                              {"  "}of{"  "}
                              <span className="font-bold text-base text-black900 ">
                                {" "}
                                {filteredHistory.length} videos
                              </span>
                            </div>
                            <Pagination
                              listOfItems={
                                filteredHistory !== undefined
                                  ? filteredHistory
                                  : []
                              }
                              itemsPerPage={itemsPerPage}
                              currentPage={currentPage}
                              setCurrentPage={setCurrentPage}
                              setItemsPerPage={setItemsPerPage}
                              loadUserOption={() => {}}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ) : (
              ""
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default WatchHistory;
