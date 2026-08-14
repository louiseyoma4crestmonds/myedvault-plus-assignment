import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import VideoPage from "src/Candidate/atoms/VideoPage";
import DocumentPage from "@/admin/atoms/DocumentPage";
import LearningPageLayout from "src/Candidate/layouts/LearningPageLayout";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";

import { getSessionDetails } from "src/pages/api/user";
import {
  getModuleContent,
  getTaskContent,
  getUserId,
} from "src/pages/api/course-manager";
import { getUserNote } from "src/pages/api/user-objectives";

function LearningRevisionPage(): JSX.Element {
  const { data: session, status } = useSession();
  const [nextTitle] = useState("");
  const [contentType, setContentType] = useState("VIDEO");
  const [contentData, setContentData] = useState("");
  const [objectiveId] = useState("");
  const [contentLoaded, setContentLoaded] = useState(false);
  const [currentTask, setCurrentTask] = useState<any>();
  const [pageReady, setPageReady] = useState(false);
  const [userNotes, setUserNotes] = useState([]);
  const [hasQuiz, setHasQuiz] = useState(false);

  const lastObjective = false;
  const Revise = true;

  // console.log("setNextTitle", setNextTitle, setObjectiveId);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  const getUserNotes = (email1: string, token1: string) => {
    getUserNote(email1, token1).then((userNoteResponse) => {
      setUserNotes(userNoteResponse?.data.data);
      setContentLoaded(true);
    });
  };

  useEffect(() => {
    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace(
          {
            pathname: "/admin-portal/onboarding/sign-in",
          },
          "/admin-portal/onboarding/sign-in"
        );
      } else {
        getUserId(
          response.user.user.token.token.email,
          response.user.user.token.token.userToken
        ).then((userIdResponse) => {
          if (userIdResponse.data.data.id !== undefined) {
            getUserNotes(
              response.user.user.token.token.email,
              response.user.user.token.token.userToken
            );

            if (
              localStorage.getItem("content-detail")?.split(",")[0] === "true"
            ) {
              getModuleContent(
                Number(localStorage.getItem("content-detail")?.split(",")[1]) ||
                  0,
                response.user.user.token.token.userToken
              ).then((contentResponse) => {
                setContentData(contentResponse.data.data.content_url);
                setCurrentTask(contentResponse.data.data);

                setContentType("VIDEO");
                setPageReady(true);
              });
            } else {
              getTaskContent(
                Number(localStorage.getItem("content-detail")?.split(",")[1]) ||
                  0,
                response.user.user.token.token.userToken
              ).then((contentResponse) => {
                //     console.log("content response....", contentResponse);

                setContentData(contentResponse.data.data.content_url);
                setCurrentTask(contentResponse.data.data);

                setContentType("VIDEO");

                setPageReady(true);
              });
            }

            setHasQuiz(false);
          }
        });
      }
    });
  }, []);

  const startQuiz = () => {
    //  console.log("testing last objective.....",lastObjective)
    Router.push(
      {
        pathname: "/candidate/learningJourney",
        query: {
          stage: "quiz",
        },
      },
      "/candidate/learningJourney"
    );
  };

  const backToQuiz = () => {
    startQuiz();
  };

  if (pageReady) {
    return (
      <LearningPageLayout
        userNotes={userNotes}
        title={currentTask.title}
        nextTitle={nextTitle}
        backToQuiz={backToQuiz}
        startQuiz={startQuiz}
        currentTaskId={currentTask.task}
        hasQuiz={hasQuiz}
        revise={Revise}
        lastObjective={lastObjective}
      >
        {contentType === "VIDEO" && contentLoaded === true ? (
          <VideoPage contentBody={contentData} />
        ) : contentType === "DOCUMENT" && contentLoaded === true ? (
          <DocumentPage
            userToken={session?.user.user.token.token.userToken}
            learningObjectId={objectiveId + ""}
          />
        ) : (
          <div className="flex w-full h-screen justify-center items-center">
            <LoadingSpinner />
          </div>
        )}
      </LearningPageLayout>
    );
  }
  return <div />;
}

export default LearningRevisionPage;
