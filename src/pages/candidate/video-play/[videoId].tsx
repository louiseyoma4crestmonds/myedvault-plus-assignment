import axios from "axios";
import Router, { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import VideoInstance from "src/Candidate/molecules/VideoInstance";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import VideoLikes from "src/Candidate/atoms/VideoLikes";
import VideoDislikes from "src/Candidate/atoms/VideoDiskes";
import VidFavourite from "src/Candidate/atoms/VidFavourite";
import VidDescription from "src/Candidate/atoms/VidDescription";
import VidComment from "src/Candidate/molecules/VidComment";
import { appURL } from "src/services/connection";
import { LoginProps } from "src/services/dataTypeDefinition.type";

function VideoPlay(props: LoginProps) {
  const { userData } = props;
  const router = useRouter();

  const { status, data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const email = session?.user.user.token.token.email;

  const [video, setVideo] = useState<any>("");
  const [videoSource, setVideoSource] = useState("");
  const [videoId, setVideoId] = useState("");
  const [videoLikes, setVideoLikes] = useState(video.likes);
  const [comments, setComments] = useState([]);
  // const [suggestedVideos, setSuggestedVideos] = useState([]);
  // const [candidatesRole, setCandidatesRole] = useState([]);
  const [textAreaState, setTextAreaState] = useState();
  const [textArea, setTextArea] = useState("");

  const videoID = router.query.videoId;

  const adjustTextArea = (stateOfTextArea: any) => {
    setTextAreaState(stateOfTextArea);
  };

  const handleTextarea = (evt: any) => {
    evt.preventDefault();
    setTextArea(evt.target.value);
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  // Function that fetched comments
  const fetchComments = () => {
    // Fetch Video Comments
    axios
      .get(`${appURL}/video-library/video/comments/${videoID}`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then((response) => {
        setComments(response.data.data[0]);
      })
      .catch((error) => error);
  };

  const submitComment = (comment: any) => {
    axios
      .post(
        `${appURL}/video-library/video/comments/${videoID}`,
        {
          email,
          comment,
        },
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      )
      .then(() => {
        // Fetch all comments for video and update the state of comment
        fetchComments();
      })
      .catch((error) => error);
  };

  const postComment = () => {
    // reduce size of text area
    adjustTextArea("reduced");
    // Post comment to database and update state of comments
    const textID = document.getElementById(
      "message"
    ) as HTMLInputElement | null;
    if (textID?.value.length !== 0) {
      submitComment(textID?.value);
    }

    // Clear textarea
    // textID!.value = "";
    setTextArea("");
  };

  useEffect(() => {
    if (document) {
      /* eslint-disable @typescript-eslint/no-unused-vars */
      const textID = document.getElementById("message");
      /* eslint-disable @typescript-eslint/no-unused-vars */
    }
  }, []);

  const likeVideo = () => {
    const data = {
      video_id: videoID,
      is_liked: true,
      email,
    };
    axios
      .post(`${appURL}/video-library/like-video`, data, {
        headers: {
          Authorization: `Token ${token}`,
        },
      })
      .then((response) => {
        if (response.data.data[0].is_liked === true) {
          setVideoLikes(videoLikes + 1);
        } else {
          setVideoLikes(videoLikes - 1);
        }
      })
      .catch((error) => error);
  };

  useEffect(() => {
    if (token !== "") {
      axios
        .get(`${appURL}/video-library/video/${videoID}`, {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "application/json; charset=utf8",
          },
        })
        .then((response) => {
          setVideo(response.data.data[0]);
          setVideoId(response.data.data[0].id);
          setVideoSource(response.data.data[0].source);
          setVideoLikes(response.data.data[0].likes);
        })
        .catch((error) => error);

      // fetch users' role

      axios
        .get(`${appURL}/user/${email}`, {
          headers: {
            Authorization: `Token ${token}`,
          },
        })
        .then(() => {
          // setCandidatesRole(response.data.data[0].role);
        })
        .catch((error) => error);

      axios
        .get(`${appURL}/video-library/video-list/${email}/category/${""}`, {
          headers: {
            Authorization: `Token ${token}`,
          },
        })
        .then(() => {
          // setSuggestedVideos(response.data.data[0]);
        })
        .catch((error) => error);
    }
  }, [token, videoID]);

  return (
    <AppLayout
      userData={userData}
      pageTitle="Video Library"
      title={video.title}
    >
      {/** <div className="mb-10"> Back </div> */}
      <div className="flex gap-8 flex-col tablet:flex-col laptop:flex-col desktop:flex-row">
        <div className="w-full laptop:w-full desktop:w-2/3">
          {video !== "" ? (
            <VideoInstance
              key={video.id}
              videoDetails={videoSource}
              videoId={videoId}
            />
          ) : (
            <div>loading......</div>
          )}
          <div className="mt-10 flex gap-8">
            <div>
              {video.totalViews} {video.totalViews > 1 ? "Views" : "View"}
            </div>

            <div
              className="cursor-pointer"
              onClick={() => {
                likeVideo();
              }}
              onKeyDown={() => {
                likeVideo();
              }}
              role="button"
              tabIndex={0}
            >
              <VideoLikes> {videoLikes} </VideoLikes>
            </div>

            <div>
              <VideoDislikes videoId={video.id} />
            </div>
            <div>
              <VidFavourite videoId={video.id}> Favourite </VidFavourite>
            </div>
          </div>
          <hr />
          <div className="w-7/12 phone:w-full mt-4">
            <VidDescription
              title={video.title}
              description={video.description}
            />
          </div>
          <div className="w-7/12 phone:w-full mt-6">
            <div className="text-[22px] text-crest-brown font-medium ">
              Comments
            </div>
            <div className="mt-5 relative">
              <textarea
                className={
                  textAreaState === "expanded"
                    ? "w-full h-[150px] rounded-lg border-none border-[#FCDED4] text-lg text-crest-gray p-4 tablet:w-3/4 phone:w-3/4 "
                    : "w-full h-[80px] rounded-lg border-none border-[#FCDED4] text-lg text-crest-gray p-4 tablet:w-3/4 phone:w-3/4"
                }
                id="message"
                value={textArea}
                onChange={handleTextarea}
                placeholder="share your thoughts"
                onClick={() => adjustTextArea("expanded")}
              />

              <button
                type="button"
                className={
                  textAreaState === "expanded"
                    ? "bg-crest-pink py-2 px-5 text-crest-white rounded-md absolute top-[100px] left-[23px]"
                    : "bg-crest-pink py-2 px-5 text-crest-white rounded-md absolute top-[100px] left-[23px] hidden"
                }
                onClick={() => {
                  postComment();
                }}
              >
                Post
              </button>
            </div>
          </div>
          <div className="mt-10">
            {comments.length > 0
              ? comments.map((vids: any) => (
                  <VidComment
                    key={vids.id}
                    profilePic={vids.comentor.profile_image}
                    firstName={vids.comentor.first_name}
                    lastName={vids.comentor.last_name}
                    actualComment={vids.actualComment}
                  />
                ))
              : null}
          </div>
        </div>
        <div />
      </div>
    </AppLayout>
  );
}

export default VideoPlay;
