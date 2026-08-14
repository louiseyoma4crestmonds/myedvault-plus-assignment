import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useSession } from "next-auth/react";
import { getUserVideo } from "src/pages/api/videoLibrary";
import { appURL } from "src/services/connection";
import { VidFavouriteProps } from "./VidFavourite.types";

import styles from "./VidFavourite.module.css";

function VidFavourite(props: VidFavouriteProps) {
  const { children, videoId } = props;

  const { data: session } = useSession();

  const token = session?.user.user.token.token.userToken;
  const email = session?.user.user.token.token.email;
  const [favouriteState, setFavouriteState] = useState<any>();

  useEffect(() => {
    if (favouriteState === undefined && videoId !== undefined) {
      getUserVideo(email, videoId, token)
        .then((response: any) => {
          setFavouriteState(response.data.data.isFavourite);
        })
        .catch((error) => {
          console.log("louis: ", error);
        });
    }
  });

  const markAsFavourite = (readyToPost: any) => {
    const data = {
      video_id: videoId,
      is_liked: true,
      email,
    };
    if (readyToPost === true) {
      axios
        .post(`${appURL}/video-library/favourite-video`, data, {
          headers: { Authorization: `Token ${token}` },
        })
        .then((response) => {
          setFavouriteState(response.data.data[0].is_favourite);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const handleClick = () => {
    markAsFavourite(true);
  };

  return (
    <div className={styles.VidFavouriteWrapper}>
      <div
        onClick={handleClick}
        onKeyDown={handleClick}
        role="button"
        tabIndex={0}
      >
        {favouriteState === undefined ? (
          <div />
        ) : favouriteState === true ? (
          <Image
            src="/icons/orangeHeart.svg"
            width={20}
            height={20}
            alt="orange heart"
          />
        ) : favouriteState === false ? (
          <Image
            src="/icons/transparentHeart.svg"
            width={20}
            height={20}
            alt="transparent heart"
          />
        ) : (
          <div />
        )}
      </div>
      <span>{children}</span>
    </div>
  );
}

export default VidFavourite;
