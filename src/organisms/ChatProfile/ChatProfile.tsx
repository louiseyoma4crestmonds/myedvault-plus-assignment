import ProfileHeader from "../../molecules/ProfileHeader/ProfileHeader";
import ProfileInfoSection from "../../molecules/ProfileInfoSection/ProfileInfoSection";
import styles from "./ChatProfile.module.css";

export default function ChatProfile(): JSX.Element {
  return (
    <div className={styles.container}>
      <ProfileHeader
        name="Leslie Alexander"
        jobRole="Front-End Developer"
        avatar="/icons/avatarSample.svg"
        status="online"
      />
      <ProfileInfoSection
        email="Candidate6@crestagile.com"
        phone="+234 903 445 2340"
      />
    </div>
  );
}
