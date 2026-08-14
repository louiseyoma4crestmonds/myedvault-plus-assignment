import React from "react";
import Image from "next/image";
import sampleProfileImage from "public/sampleProfileImage.svg";

import styles from "./ProfileImage.module.css";

import { ProfileImageProps } from "./ProfileImage.types";

function ProfileImage(props: ProfileImageProps) {
  const { imageUrl } = props;

  const renderPlaceholder = () => sampleProfileImage;

  return (
    <div className={styles.profileImageContainer}>
      <Image
        src={imageUrl === undefined ? renderPlaceholder() : imageUrl}
        width={40}
        height={40}
        alt="Your profile picture"
      />
    </div>
  );
}

export default ProfileImage;
