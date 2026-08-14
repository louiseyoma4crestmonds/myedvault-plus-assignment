import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { markAsFavourite } from "src/pages/api/videoLibrary";

import PlayIcon from "src/Candidate/atoms/Icons/PlayIcon";
import DurationIcon from "src/Candidate/atoms/Icons/DurationIcon";
import VideoProducer from "src/Candidate/atoms/Icons/VideoProducer";
import { formatTime } from "src/services/utilities/formatTime";
import RemoveIcon from "src/Candidate/atoms/Icons/remove";
import FavoriteIcon from "src/Candidate/atoms/Icons/FavoriteIcon";
import VideoProgress from "src/Candidate/atoms/Icons/VideoProgress";
import { VideoCardProps } from "./VideoCard.types";

import styles from "./VideoCard.module.css";
import CheckBox from "../CheckBox";

function VideoCard(props: VideoCardProps) {
  const {
    id,
    videoId,
    thumbnail,
    duration,
    isFavourite,
    producer,
    progress = 0,
    progressWidth = "210",
    progressHeight = "10",
    views,
    likes,
    title,
    cardType,
    selected,
    showRemoveIcon = false,
    showFavourite = false,
    watchedSeconds = 0,
    getCheckedElement,
    remove,
  } = props;

  const router = useRouter();
  const [faved, setFaved] = useState<boolean>();
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userToken;

  const startTime = (duration * progress) / 100;

  const handleClick = (e: any) => {
    e.preventDefault();
    router.push({
      pathname: "/candidate/video-play/" + videoId,
      query: { duration: startTime, watchedSeconds },
    });
  };

  if (cardType === "landscape") {
    return (
      <div className={styles.landscapeWrapper}>
        <div
          className="phone:w-5/12 w-5/12 h-auto  rounded"
          style={{
            backgroundImage: "url(" + thumbnail + ")",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPositionX: "center",
          }}
          onClick={handleClick}
          onKeyDown={handleClick}
          role="button"
          tabIndex={0}
        >
          <div className="w-full h-full flex flex-col justify-center">
            <div className="w-full h-4/6 self-center flex  justify-center">
              <div>
                <div className="self-center mt-4 mobile:hidden">
                  <PlayIcon device="" />
                </div>
                <div className="hidden mobile:inline-block self-center mt-4 ">
                  <PlayIcon device="mobile" />
                </div>
              </div>
            </div>
            <div className="w-full flex flex-row-reverse text-white px-1 text-xs font-normal ">
              <div className="flex gap-x-1 rounded phone:p-0.5 p-1.5 bg-black opacity-80 ">
                <div className="self-center">
                  <DurationIcon />
                </div>
                <div className="self-center">{formatTime(duration)}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full py-3 space-y-4">
          <div className="w-full px-2 flex justify-between">
            <VideoProducer
              producer={producer}
              phoneFontSize={"xs"}
              bkg="#FCE7E5"
              textColor="#555555"
              fontSize="base"
              color="#663AC9"
            />
            <div
              onKeyDown={handleClick}
              role="button"
              tabIndex={0}
              onClick={() => {
                markAsFavourite(
                  videoId,
                  session?.user.user.token.token.email,
                  token
                ).then((res: any) => {
                  setFaved(res.data.data[0].is_favourite);
                });
              }}
            >
              <FavoriteIcon
                isFavorite={faved === undefined ? isFavourite : faved}
              />
            </div>
          </div>

          <div className="space-y-2 px-2">
            <div className="h-[52px] phone:h-[34px] phone:text-sm text-xl phone:font-normal font-medium overflow-y-hidden  hover:overflow-y-auto ">
              {title}
            </div>
            {/*
            <div className="w-2/5">
              <ExperienceLevel experience={experienceLevel} />
            </div>
            */}

            <VideoProgress
              progress={progress}
              timeRemaining={duration - (duration * progress) / 100}
              width={progressWidth}
              height={progressHeight}
            />
          </div>
        </div>
      </div>
    );
  }

  if (cardType === "stretched") {
    return (
      <div className="drop-shadow-2xl w-full h-[180px] border border-2 rounded-lg flex drop-shadow-md">
        <div
          className="w-8/12"
          style={{
            backgroundImage: "url(" + thumbnail + ")",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPositionX: "center",
            borderLeft: "24px",
            borderTopLeftRadius: "6px",
            borderBottomLeftRadius: "6px",
          }}
          onClick={handleClick}
          onKeyDown={handleClick}
          role="button"
          tabIndex={0}
        >
          <div className="w-full h-full flex place-content-center">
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
                  <div className="self-center">{formatTime(duration)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full px-4 space-y-3 pt-4">
          <div>
            <VideoProducer
              producer={producer}
              fontSize="base"
              bkg=""
              phoneFontSize="xs"
              color="#663AC9"
            />
          </div>
          <div className="space-y-3">
            <div
              className={`${styles.stretchedTitle} overflow-x-hidden scrollbar scrollbar-none`}
            >
              {title}
            </div>

            <div className="space-y-3">
              <div className="flex gap-x-4 text-black500">
                {/*
              <div className="w-2/12">
                <ExperienceLevel experience={experienceLevel} />
              </div>
              */}

                <div className="self-center">{views} Views</div>
                <div className="self-center">
                  <div className="self-center w-1 h-1 rounded-full bg-black500" />
                </div>
                <div className="self-center">{likes} Likes</div>
              </div>

              <div className="w-full">
                <VideoProgress
                  progress={progress}
                  timeRemaining={duration - (duration * progress) / 100}
                  width={progressWidth}
                  height={progressHeight}
                />
              </div>
            </div>
          </div>
        </div>
        <div
          className={
            showFavourite ? "w-1/12 flex flex-row-reverse py-2 px-2" : "hidden"
          }
          onKeyDown={handleClick}
          role="button"
          tabIndex={0}
          onClick={() => {
            markAsFavourite(
              videoId,
              session?.user.user.token.token.email,
              token
            ).then((res: any) => {
              setFaved(res.data.data[0].is_favourite);
            });
          }}
        >
          <FavoriteIcon
            isFavorite={faved === undefined ? isFavourite : faved}
          />
        </div>
      </div>
    );
  }

  if (cardType === "potrait") {
    return (
      <div className={`${styles.potraitWrapper} `}>
        <div>
          <div
            className={styles.potraitThumbnail}
            style={{
              backgroundImage: "url(" + thumbnail + ")",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPositionX: "center",
            }}
            onClick={handleClick}
            onKeyDown={handleClick}
            role="button"
            tabIndex={0}
          >
            <div className="w-full h-full flex flex-col justify-center px-2">
              <div className="w-full h-4/6 self-center flex  justify-center">
                <div className="self-center mt-4">
                  <div className="inline-block phone:hidden ">
                    <PlayIcon device="desktop" />
                  </div>
                  <div className="hidden phone:inline-block ">
                    <PlayIcon device="mobile" />
                  </div>
                </div>
              </div>
              <div className="w-full flex flex-row-reverse text-white px-1 phone:text-[10px] text-xs font-normal ">
                <div className="flex gap-x-1 rounded phone:p-0.5 p-1.5 bg-black opacity-80 ">
                  <div className="self-center">
                    <DurationIcon />
                  </div>
                  <div className="self-center">{formatTime(duration)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 mb-2 px-2 space-y-4 phone:space-y-1  text-xs font-normal">
          <div className="space-y-4">
            <div className=" flex justify-between">
              <div
                onClick={handleClick}
                onKeyDown={handleClick}
                role="button"
                tabIndex={0}
                className="w-full"
              >
                <VideoProducer
                  producer={producer}
                  fontSize="base"
                  bkg=""
                  phoneFontSize="xs"
                  color="#663AC9"
                />
              </div>

              <div
                onKeyDown={handleClick}
                role="button"
                tabIndex={0}
                onClick={() => {
                  markAsFavourite(
                    videoId,
                    session?.user.user.token.token.email,
                    token
                  ).then((res: any) => {
                    setFaved(res.data.data[0].is_favourite);
                  });
                }}
              >
                <FavoriteIcon
                  isFavorite={faved === undefined ? isFavourite : faved}
                />
              </div>
            </div>

            <div
              className="space-y-"
              onClick={handleClick}
              onKeyDown={handleClick}
              role="button"
              tabIndex={0}
            >
              <div
                className={`${styles.landscapeTitle} overflow-x-hidden overflow-y-hidden hover:overflow-auto`}
              >
                {title}
              </div>

              {/*
              <div className="w-2/5">
                <ExperienceLevel experience={experienceLevel} />
              </div>
              */}

              <div className="flex gap-x-1 text-black500 phone:text-xs text-base phone:font-normal ">
                <div className="self-center">{views} Views</div>
                <div className="self-center w-1 h-1 bg-black500 rounded-full" />
                <div className="self-center">{likes} Likes</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cardType === "flexible") {
    return (
      <div className="w-full h-[180px] border rounded flex justify-between">
        <div
          className="w-4/12 h-auto  rounded"
          style={{
            backgroundImage: "url(" + thumbnail + ")",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPositionX: "center",
          }}
          onClick={handleClick}
          onKeyDown={handleClick}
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
                <div className="self-center">{formatTime(duration)}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-8/12 px-3 py-3">
          <div className="flex justify-between pb-4">
            <VideoProducer
              producer={producer}
              fontSize="base"
              bkg=""
              phoneFontSize="xs"
              color="#FC4409"
            />
          </div>
          <div className={`${styles.flexibleTitle}`}>{title}</div>
          <div className="pt-4">
            <div className="w-full flex phone:gap-x-0 gap-x-2 text-black500 phone:justify-between phone:text-xs">
              {/*
              <div className="w-auto">
                <ExperienceLevel experience={experienceLevel} />
              </div>
              */}
              <div className="self-center">
                <div className="self-center w-1 h-1 rounded-full bg-black500" />
              </div>

              <div className="self-center phone:text-xs">{views} Views</div>
              <div className="self-center">
                <div className="self-center w-1 h-1 rounded-full bg-black500" />
              </div>
              <div className="self-center phone:text-xs">{likes} Likes</div>
            </div>
          </div>
        </div>

        <div className=" flex flex-col justify-between mt-4">
          <CheckBox
            id={id}
            state="default"
            checked={selected}
            getCheckedElement={getCheckedElement}
          />
          <div className="w-full flex  gap-x-1">
            <div
              onClick={remove}
              onKeyDown={handleClick}
              role="button"
              tabIndex={0}
              className={showRemoveIcon ? "self-center" : "hidden"}
            >
              <div className="self-center">
                <RemoveIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div>Loading</div>;
}

export default VideoCard;
