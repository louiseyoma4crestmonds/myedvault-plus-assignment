import React from "react";
import Image from "next/image";
import sampleProfileImage from "public/images/defaultProfileImage.svg";
import { ProfileImageProps } from "./ProfileImage.types";
import styles from "./ProfileImage.module.css";

function ProfileImage(props: ProfileImageProps) {
  const { imageUrl } = props;

  const renderPlaceholder = () => sampleProfileImage;

  return (
    <div className={styles.profileImageContainer}>
      <Image
        src={
          imageUrl === undefined || imageUrl === ""
            ? renderPlaceholder()
            : imageUrl
        }
        width={40}
        height={40}
        alt="Your profile picture"
      />
    </div>
  );
}

export default ProfileImage;
