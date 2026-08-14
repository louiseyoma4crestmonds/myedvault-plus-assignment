import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import Button from "src/Candidate/atoms/Button";
import { getCourseVideos } from "src/pages/api/videoLibrary";
import { CourseVideoProps } from "./CourseVideo.types";
import styles from "./CourseVideo.module.css";
import VideoCard from "../VideoCard";

function CourseVideo(props: CourseVideoProps) {
  const { group, courseTitle } = props;
  const { data: session } = useSession();
  const [courseVideos, setCourseVideos] = useState([]);
  const token = session?.user.user.token.token.userToken;
  const email = session?.user.user.token.token.email;

  const router = useRouter();

  useEffect(() => {
    if (
      email !== undefined &&
      courseTitle !== undefined &&
      token !== undefined
    ) {
      getCourseVideos(email, courseTitle, token)
        .then((response: any) => {
          setCourseVideos(response.data.data[0]);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, []);

  return (
    <div>
      {group === "FREE" ? (
        <div className={styles.CourseVideoWrapper}>
          {courseVideos.map((video: any, index) => (
            <div className={styles.CourseVideoDiv}>
              {index > 1 ? (
                <div className="w-full relative  ">
                  <div className="w-64 h-full bg-crest-black opacity-50 absolute " />
                  <div className="w-64 h-full  absolute flex place-content-center">
                    <div className="self-center space-y-4">
                      <div className="z-50">
                        <Button
                          onClick={() => {
                            router.push({ pathname: "/upgrade" });
                          }}
                        >
                          Upgrade now
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none">
                    <VideoCard
                      key={video.id}
                      id={video.id}
                      status={video.status}
                      videoId={video.video.id}
                      thumbnail={video.video.thumbnail}
                      duration={video.video.duration}
                      producer={video.video.producer}
                      likes={video.video.likes}
                      title={video.video.title}
                      category={video.video.category}
                      isFavourite={video.isFavourite}
                      experienceLevel=""
                      cardType="potrait"
                      selected={false}
                      getCheckedElement={() => {}}
                    />
                  </div>
                </div>
              ) : (
                <div className={styles.CourseVideoDiv}>
                  <VideoCard
                    key={video.id}
                    id={video.id}
                    status={video.status}
                    videoId={video.video.id}
                    thumbnail={video.video.thumbnail}
                    duration={video.video.duration}
                    producer={video.video.producer}
                    likes={video.video.likes}
                    title={video.video.title}
                    category={video.video.category}
                    isFavourite={video.isFavourite}
                    experienceLevel=""
                    cardType="potrait"
                    selected={false}
                    getCheckedElement={() => {}}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.CourseVideoWrapper}>
          {courseVideos.map((video: any) => (
            <div className={styles.CourseVideoDiv}>
              <VideoCard
                key={video.id}
                id={video.id}
                status={video.status}
                videoId={video.video.id}
                thumbnail={video.video.thumbnail}
                duration={video.video.duration}
                producer={video.video.producer}
                likes={video.video.likes}
                title={video.video.title}
                category={video.video.category}
                isFavourite={video.isFavourite}
                experienceLevel=""
                cardType="potrait"
                selected={false}
                getCheckedElement={() => {}}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseVideo;
