import Image from "next/image";
import { ProfileHeaderProps } from "./ProfileHeader.types";
import styles from "./ProfileHeader.module.css";

export default function ProfileHeader({
  name,
  jobRole,
  avatar,
}: ProfileHeaderProps): JSX.Element {
  return (
    <div className={styles.container}>
      <Image
        src={avatar}
        alt={name}
        width={95}
        height={95}
        className={styles.avatar}
      />
      <div className={styles.statusWrapper}>
        <div className={styles.statusIndicator} />
      </div>
      <div className={styles.infoWrapper}>
        <div className={styles.textGroup}>
          <div className={styles.name}>{name}</div>
          <div className={styles.role}>{jobRole}</div>
        </div>
      </div>
    </div>
  );
}
