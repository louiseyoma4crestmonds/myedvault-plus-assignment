import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Router, { useRouter } from "next/router";
import VideoCard from "src/Candidate/molecules/VideoCard";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import Emptyfavourites from "src/Candidate/atoms/Icons/EmptyFavourite";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Pagination from "@/sharedComponents/molecules/Pagination";
import {
  getFavourites,
  unfavouriteVideos,
  updateUserVideoList,
  searchTenantsVideos,
} from "src/pages/api/videoLibrary";
import VideoHubNavBar from "src/Candidate/organisms/VideoHubNavBar";
import Button from "@/admin/atoms/Button";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";

import { LoginProps } from "src/services/dataTypeDefinition.type";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox";
import NoSearchResult from "src/Candidate/atoms/Icons/NoSearchResult";
import RemoveIcon from "src/Candidate/atoms/Icons/remove";
import PlayIcon from "src/Candidate/atoms/Icons/PlayIcon";
import DurationIcon from "src/Candidate/atoms/Icons/DurationIcon";
import VideoProducer from "src/Candidate/atoms/Icons/VideoProducer";

function Favourites(props: LoginProps): JSX.Element {
  interface IUserVideos {
    id: number;
    isDisliked: boolean;
    isFavourite: boolean;
    isLiked: boolean;
    isSubbested: boolean;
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

  const router = useRouter();
  const { data: session, status } = useSession();

  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const email =
    session?.user.user.token.token.userData.data[0].user.email ?? "";

  const [activeNavBar, setActiveNavBar] = useState<any>("Favourites");

  const { userData } = props;
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedVideos, setSearchedVideos] = useState<any>(["empty"]);

  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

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

  const [favourites, setFavourites] = useState<any>(["empty"]);

  const [selectAllFavourites, setSelectAllFavourites] = useState<any>("");
  const [checkBoxValue, setCheckBoxValue] = useState<boolean>(false);
  const [lengthOfFavouriteIdsToDelete, setLengthOfFavouriteIdsToDelete] =
    useState<number>(0);
  const [favouriteIdsToDelete, setFavouriteIdsTodelete] = useState<number[]>(
    []
  );

  useEffect(() => {
    if (
      selectAllFavourites[0] === "checkAllFavouritesDesktop" &&
      selectAllFavourites[1]
    ) {
      setCheckBoxValue(true);
    } else {
      setCheckBoxValue(false);
    }
  }, [selectAllFavourites]);

  useEffect(() => {
    if (token !== "") {
      getFavourites(email, token).then((response: any) => {
        if (response !== undefined) {
          setFavourites(response.data.data[0]);
        }
      });
    }
  }, [activeNavBar, email, token]);

  const removeFromFavourite = (id: any) => {
    unfavouriteVideos(id, token).then(() => {
      getFavourites(email, token).then((response: any) => {
        if (response !== undefined) {
          setFavourites(response.data.data[0]);
        }
      });
    });
  };

  const removeMarkedVideos = () => {
    for (let i = 0; i < favouriteIdsToDelete.length; i += 1) {
      removeFromFavourite(favouriteIdsToDelete[i]);
    }
    setFavouriteIdsTodelete([]);
    Router.reload();
  };

  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && token) {
      if (searchTerm.length > 2) {
        searchTenantsVideos(token, searchTerm).then((response) => {
          setSearchedVideos(response.data.data[0]);
        });
      }
    }
  }, [searchTerm]);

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
      title="Favourite Videos"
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
        <div className="w-full pb-12 rounded bg-crest-white pt-6">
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
            <div>
              <VideoHubNavBar
                navBarItems={["Videos", "Watch-History", "Favourites"]}
                activeItem={activeNavBar}
                passActiveItemToParent={setActiveNavBar}
              />
              {activeNavBar === "Favourites" ? (
                <div className="pt-7  px-5">
                  {favourites[0] === "empty" ? (
                    <div className="flex w-full h-64 justify-center items-center">
                      <LoadingState />
                    </div>
                  ) : favourites.length < 1 ? (
                    <Emptyfavourites />
                  ) : (
                    <div>
                      <div className="py-6 flex  w-full  border-b">
                        <div className="w-full self-center">
                          <div className="w-1/4 phone:w-3/5 text-center bg-primaryTwo50 text-primaryTwo900 py-3 px-6 border border-primaryTwo900 rounded-lg">
                            Favourite Videos: {favourites.length}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between py-6">
                        <div className="flex gap-x-4">
                          <div className="self-center">
                            <CheckBox
                              id={"checkAllFavouritesDesktop"}
                              checked={false}
                              getCheckedElement={setSelectAllFavourites}
                              state="default"
                            />
                          </div>
                          <div className="self-center text-base font-normal text-black500">
                            {selectAllFavourites[0] ===
                              "checkAllFavouritesDesktop" &&
                            selectAllFavourites[1]
                              ? favourites?.length
                              : favouriteIdsToDelete.length}{" "}
                            of {favourites?.length} selected
                          </div>
                        </div>

                        <div
                          className={
                            checkBoxValue || lengthOfFavouriteIdsToDelete > 0
                              ? "self-center"
                              : "opacity-25 self-center pointer-events-none"
                          }
                        >
                          <div className="">
                            <Button
                              variant="primaryRed500"
                              width="full"
                              onClick={() => {
                                if (
                                  selectAllFavourites[0] ===
                                    "checkAllFavouritesDesktop" &&
                                  selectAllFavourites[1]
                                ) {
                                  for (
                                    let i = 0;
                                    i < favourites.length;
                                    i += 1
                                  ) {
                                    unfavouriteVideos(
                                      favourites[i].id,
                                      token
                                    ).then(() => {
                                      getFavourites(email, token).then(
                                        (response: any) => {
                                          if (response !== undefined) {
                                            setFavourites(
                                              response.data.data[0]
                                            );
                                          }
                                        }
                                      );
                                    });
                                  }
                                } else {
                                  removeMarkedVideos();
                                }
                              }}
                            >
                              <div className="flex flex-row gap-x-2">
                                <div className="self-center">
                                  <ButtonText>
                                    <span className="text-white">Remove</span>
                                  </ButtonText>
                                </div>
                              </div>
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div className="pb-12">
                        <div className="pb-8 flex gap-y-6 flex-col ">
                          {favourites?.map(
                            (video: IUserVideos, index: number) =>
                              index >= (currentPage - 1) * itemsPerPage &&
                              index < itemsPerPage * currentPage ? (
                                <div>
                                  <div className="w-full h-[180px] border rounded flex justify-between">
                                    <div
                                      className="w-4/12 h-auto  rounded"
                                      style={{
                                        backgroundImage:
                                          "url(" + video.video.thumbnail + ")",
                                        backgroundRepeat: "no-repeat",
                                        backgroundSize: "cover",
                                        backgroundPositionX: "center",
                                      }}
                                      onClick={() => {
                                        router.push({
                                          pathname:
                                            "/candidate/video-play/" + video.id,
                                        });
                                      }}
                                      onKeyDown={() => {
                                        router.push({
                                          pathname:
                                            "/candidate/video-play/" + video.id,
                                        });
                                      }}
                                      role="button"
                                      tabIndex={0}
                                    >
                                      <div className="w-full h-full flex flex-col justify-center">
                                        <div className="w-full h-4/6 self-center flex  justify-center">
                                          <div className="self-center mt-4">
                                            <div>
                                              <div className="self-center mt-4 mobile:hidden">
                                                <PlayIcon device="" />
                                              </div>
                                              <div className="hidden mobile:inline-block self-center mt-4 ">
                                                <PlayIcon device="mobile" />
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="w-full flex flex-row-reverse text-white px-1 phone:text-[10px] text-xs font-normal ">
                                          <div className="flex gap-x-1 rounded phone:p-0.5 p-1.5 bg-black opacity-80 ">
                                            <div className="self-center">
                                              <DurationIcon />
                                            </div>
                                            <div className="self-center">
                                              {video.video.duration}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="w-8/12 px-3 py-3">
                                      <div className="flex justify-between pb-4">
                                        <VideoProducer
                                          producer={video.video.producer}
                                          fontSize="base"
                                          phoneFontSize="xs"
                                          color="#FC4409"
                                        />
                                      </div>
                                      <div className="phone:h-auto text-crest-brown phone:text-sm phone:font-normal text-xl font-medium whitespace-normal overflow-ellipsis overflow-hidden truncate">
                                        {video.video.title}
                                      </div>
                                      <div className="pt-4">
                                        <div className="w-full phone:w-3/5 flex phone:gap-x-0 gap-x-2 text-black500 phone:justify-between phone:text-xs">
                                          <div className="self-center phone:text-xs">
                                            {video.video.totalViews} Views
                                          </div>
                                          <div className="self-center">
                                            <div className="self-center w-1 h-1 rounded-full bg-black500" />
                                          </div>
                                          <div className="self-center phone:text-xs">
                                            {video.video.likes} Likes
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    <div className=" flex flex-col justify-between mt-4">
                                      <CheckBox
                                        id={video?.id?.toString()}
                                        state="default"
                                        checked={checkBoxValue}
                                        getCheckedElement={() => {
                                          let found = false;
                                          let elementPosition = 0;
                                          for (
                                            let i = 0;
                                            i < favouriteIdsToDelete.length;
                                            i += 1
                                          ) {
                                            if (
                                              favouriteIdsToDelete[i] ===
                                              video.id
                                            ) {
                                              found = true;
                                              elementPosition = i;
                                            }
                                          }
                                          if (found) {
                                            favouriteIdsToDelete.splice(
                                              elementPosition,
                                              1
                                            );
                                            setLengthOfFavouriteIdsToDelete(
                                              lengthOfFavouriteIdsToDelete - 1
                                            );
                                          }
                                          if (!found) {
                                            favouriteIdsToDelete.push(video.id);
                                            setLengthOfFavouriteIdsToDelete(
                                              lengthOfFavouriteIdsToDelete + 1
                                            );
                                          }
                                        }}
                                      />
                                      <div className="w-full flex  gap-x-1">
                                        <div
                                          onClick={() => {
                                            removeFromFavourite(video.id);
                                          }}
                                          onKeyDown={() => {
                                            removeFromFavourite(video.id);
                                          }}
                                          role="button"
                                          tabIndex={0}
                                          className="self-center"
                                        >
                                          <RemoveIcon />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : null
                          )}
                          <div className="phone:hidden w-full flex gap-x-6 flex-row-reverse ">
                            <div>
                              <Pagination
                                listOfItems={
                                  favourites !== undefined ? favourites : []
                                }
                                itemsPerPage={itemsPerPage}
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                setItemsPerPage={setItemsPerPage}
                                loadUserOption={() => {}}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="hidden phone:absolute phone:py-16 phone:px-4 phone:bg-crest-background phone:left-0 phone:right-0 phone:flex gap-x-6 phone:gap-x-0 flex-row-reverse phone:justify-between">
                        <div>
                          <Pagination
                            listOfItems={
                              favourites !== undefined ? favourites : []
                            }
                            itemsPerPage={itemsPerPage}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                            setItemsPerPage={setItemsPerPage}
                            loadUserOption={() => {}}
                          />
                        </div>
                        <div className="self-center">
                          Showing {itemsPerPage * currentPage - 19} -{" "}
                          {itemsPerPage * currentPage}{" "}
                          <span className="phone:hidden inline-block">
                            {"   "} of <span className="text-white50">.</span>u
                          </span>
                          <span className="phone:hidden text-base font-bold ">
                            {favourites ? favourites.length : ""} videos
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                ""
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default Favourites;
