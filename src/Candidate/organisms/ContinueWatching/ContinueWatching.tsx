import React, { useState, useEffect } from "react";
import Router, { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import {
  getContinueWatchingVideos,
  updateStatus,
} from "src/pages/api/videoLibrary";
import { IUserVideos } from "src/services/dataTypeDefinition.type";
import Button from "src/Candidate/atoms/Button";
import VideoCard from "src/Candidate/molecules/VideoCard";
// import SelectBox from "@/molecules/SelectBox";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import Pagination from "src/Candidate/organisms/Pagination";
import BackButton from "src/Candidate/atoms/BackButton";
import { ContinueWatchingProps } from "./ContinueWatching.types";

function ContinueWatching(props: ContinueWatchingProps): JSX.Element {
  const router = useRouter();
  const { data: session, status } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const email = session?.user.user.token.token.email;
  const { id } = props;
  const [hasVideo, setHasVideo] = useState<boolean>(false);
  const [videos, setVideos] = useState<any>([]);
  const [videoSelectionArray, setVideoSelectionArray] = useState<any>([]);

  //  const sortValues = ["All time", "Last 3 days", "Last 7 days", "Last 30 days"];
  // const [sortChoice, setSortChoice] = useState<string>("All time");

  /* Variables for setting up the number of videos to display at a time (pagination) */
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  /* Selections for removal from continue watching */
  const [selection, setSelection] = useState<any>();
  const [selectAll, setSelectAll] = useState<any>([0, false]);

  useEffect(() => {
    /* If the selectAll checkbox is checked, selectAll[1] returns true */
    if (selectAll[1]) {
      // Reset the array of existing selections to an empty state
      setVideoSelectionArray([]);
      for (let i = 0; i < videos.length; i += 1) {
        // Populate the selection array with IDs of all videos
        videoSelectionArray.push(videos[i].id.toString());
      }
    }
    /* if it is unchecked selectAll[1] returns false */
    if (selectAll[1] === false) {
      /* Empty the selection array */
      setVideoSelectionArray([]);
    }
  }, [selectAll]);

  /* un used variables are console logged for commit purposes */
  // console.log(sortChoice, setSelectAll, setSortChoice);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/sign-in");
      console.log(setSelectAll);
    }
  }, [status]);

  useEffect(() => {
    if (token !== "") {
      getContinueWatchingVideos(email, token).then((response: any) => {
        if (response !== undefined) {
          if (response.status === 200) {
            if (response.data.status === "success") {
              if (response.data.data.length > 0) {
                setHasVideo(true);
                setVideos(response.data.data);
              }
            }
          }
        }
      });
    }
  }, [token]);

  useEffect(() => {
    if (selection !== undefined) {
      if (selection[1] === true) {
        if (!videoSelectionArray.includes(selection[0])) {
          videoSelectionArray.push(selection[0]);
        }
      }

      if (selection[1] === false) {
        if (videoSelectionArray.includes(selection[0])) {
          const videoIndex = videoSelectionArray.indexOf(selection[0]);
          if (videoIndex > -1) {
            videoSelectionArray.splice(videoIndex, 1);
          }
        }
      }
    }
  }, [selection]);

  /*

  const removeMarkedVideos = () => {
    for (let i = 0; i < videoSelectionArray.length; i += 1) {
      updateStatus(videoSelectionArray[i], email, "UNWATCHED", token).then(
        () => {}
      );
    }
    router.reload();
  };

  */

  const removeMarkedVideo = (vId: any) => {
    updateStatus(
      vId,
      session?.user.user.token.token.email,
      "UNWATCHED",
      token
    ).then(() => {
      router.reload();
    });
  };

  return (
    <div id={id} className={hasVideo ? "bg-white w-full rounded-t" : "hidden"}>
      <div className="flex justify-between pt-6 pb-4 px-6 border-b">
        <div className="self-center text-xl text-black700 phone:text-black900 font-medium">
          Continue Watching{" "}
          <span className="text-black500">({videos?.length})</span>
        </div>
        <div>
          {router.route === "/candidate/video-hub/continue-watching" ? (
            <div>
              {/*
            <SelectBox
              selectOptions={sortValues}
              getInputedValue={setSortChoice}
          /> */}
            </div>
          ) : (
            <Button
              variant="secondaryBlue500"
              width="medium"
              onClick={() => {
                router.push({
                  pathname: "/candidate/video-hub/continue-watching",
                });
              }}
            >
              <ButtonText>View all</ButtonText>
            </Button>
          )}
        </div>
      </div>
      {router.route === "/candidate/video-hub/continue-watching" ? (
        <div className="pt-7  px-5">
          <BackButton />
          {/*
          <div className="flex justify-between py-6">
            <div className="flex gap-x-4">
              <div className="self-center">
                <CheckBox
                  state="default"
                  checked={
                    arrayLength > 0 ? true : arrayLength < 1 ? false : null
                  }
                  getCheckedElement={() => {}}
                />
              </div>
              <div className="self-center text-base font-normal text-black500">
                {arrayLength} of {videos?.length} selected
              </div>
            </div>
            <div
              className={
                videoSelectionArray.length > 0
                  ? "self-center"
                  : "opacity-25 self-center pointer-events-none"
              }
            >
              <div className="hidden phone:inline-block">
                <Button
                  variant="secondaryPrimaryTwo500"
                  onClick={() => {
                    removeMarkedVideos();
                  }}
                >
                  <div className="flex flex-row gap-x-2">
                    <div className="self-center flex place-content-center px-0.5 w-4 h-4 border border-white rounded-full">
                      <div className="h-0.5 w-full self-center bg-white " />
                    </div>
                    <div className="self-center">
                      <ButtonText>
                        <span className="text-white">Remove</span>
                      </ButtonText>
                    </div>
                  </div>
                </Button>
              </div>
              <div className="phone:hidden inline-block">
                <Button
                  variant="secondaryPrimaryTwo500"
                  onClick={() => {
                    removeMarkedVideos();
                  }}
                >
                  <div className="flex flex-row gap-x-2">
                    <div className="self-center flex place-content-center px-0.5 w-4 h-4 border border-white rounded-full">
                      <div className="h-0.5 w-full self-center bg-white " />
                    </div>
                    <div className="self-center">
                      <ButtonText>
                        <span className="text-white">
                          Remove from Continue Watching
                        </span>
                      </ButtonText>
                    </div>
                  </div>
                </Button>
              </div>
            </div>
          </div>
          */}
          <div className="pb-12 py-6">
            <div className="pb-8 flex gap-y-6 flex-col phone:hidden">
              {videos?.map((video: IUserVideos, index: number) =>
                index >= (currentPage - 1) * itemsPerPage &&
                index < itemsPerPage * currentPage ? (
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
                    duration={video.video.duration}
                    timeLeft={video.timeLeft}
                    progress={Math.round(video.progress)}
                    selected={
                      selectAll[1] ? true : !selectAll[1] ? false : null
                    }
                    experienceLevel={video.video.experience_level}
                    showRemoveIcon
                    showFavourite
                    showCheckBox
                    getCheckedElement={setSelection}
                    remove={() => {
                      removeMarkedVideo(video.id.toString());
                    }}
                  />
                ) : null
              )}
              <div className="phone:hidden w-full flex gap-x-6 flex-row-reverse ">
                <div>
                  <Pagination
                    listOfItems={videos !== undefined ? videos : []}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    setItemsPerPage={setItemsPerPage}
                  />
                </div>
                <div className="self-center">
                  Showing {itemsPerPage * currentPage - 19} -{" "}
                  {itemsPerPage * currentPage}{" "}
                  <span className="phone:hidden inline-block">
                    {"   "} of <span className="text-white50">.</span>
                  </span>
                  <span className="phone:hidden text-base font-bold ">
                    {videos ? videos.length : ""} videos
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden phone:flex flex-col gap-y-4  ">
              {videos?.map((video: IUserVideos, index: number) =>
                index >= (currentPage - 1) * itemsPerPage &&
                index < itemsPerPage * currentPage ? (
                  <VideoCard
                    id={video.id.toString()}
                    cardType="flexible"
                    videoId={video.video.id}
                    thumbnail={video.video.thumbnail}
                    status={video.status}
                    category={video.video.category}
                    isFavourite={video.isFavourite}
                    producer={video.video.producer}
                    progress={Math.round(video.progress)}
                    title={video.video.title}
                    likes={video.video.likes}
                    views={video.video.totalViews}
                    duration={video.video.duration}
                    experienceLevel={video.video.experience_level}
                    showRemoveIcon
                    showFavourite
                    showCheckBox
                    selected={
                      videoSelectionArray.includes(video.id.toString())
                        ? true
                        : !videoSelectionArray.includes(video.id.toString())
                        ? false
                        : null
                    }
                    getCheckedElement={setSelection}
                    remove={() => {
                      removeMarkedVideo(video.id.toString());
                    }}
                  />
                ) : null
              )}
              <div className="phone:hidden absolute py-16 px-4 bg-crest-background left-0 right-0 flex gap-x-6 gap-x-0 flex-row-reverse justify-between">
                <div>
                  <Pagination
                    listOfItems={videos !== undefined ? videos : []}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    setItemsPerPage={setItemsPerPage}
                  />
                </div>
                <div className="self-center">
                  Showing {itemsPerPage * currentPage - 19} -{" "}
                  {itemsPerPage * currentPage}{" "}
                  <span className="phone:hidden inline-block">
                    {"   "} of <span className="text-white50">.</span>u
                  </span>
                  <span className="phone:hidden text-base font-bold ">
                    {videos ? videos.length : ""} videos
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden phone:absolute phone:py-16 phone:px-4 phone:bg-crest-background phone:left-0 phone:right-0 phone:flex gap-x-6 phone:gap-x-0 flex-row-reverse phone:justify-between">
            <div>
              <Pagination
                listOfItems={videos !== undefined ? videos : []}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                setItemsPerPage={setItemsPerPage}
              />
            </div>
            <div className="self-center">
              Showing {itemsPerPage * currentPage - 19} -{" "}
              {itemsPerPage * currentPage}{" "}
              <span className="phone:hidden inline-block">
                {"   "} of <span className="text-white50">.</span>u
              </span>
              <span className="phone:hidden text-base font-bold ">
                {videos ? videos.length : ""} videos
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-7 pb-6 px-5 flex gap-2 phone:flex-col overflow-x-scroll no-scrollbar">
          {videos?.map((video: IUserVideos, index: number) =>
            index < 3 ? (
              <div>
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
                  progressWidth="77"
                  progressHeight="4"
                  progress={Math.round(video.progress)}
                  timeLeft={video.timeLeft}
                  experienceLevel={video.video.experience_level}
                  selected={false}
                  showFavourite
                  getCheckedElement={setSelection}
                />
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
export default ContinueWatching;
