import Image from "next/image";
import ProfileInfoItem from "../../components/ProfileInfoItem/ProfileInfoItem";
import { ProfileInfoSectionProps } from "./ProfileInfoSection.types";
import styles from "./ProfileInfoSection.module.css";

export default function ProfileInfoSection({
  email,
  phone,
}: ProfileInfoSectionProps): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerText}>More Information</div>
        </div>
      </div>
      <div className={styles.infoGrid}>
        <div className={styles.infoItemWrapper}>
          <ProfileInfoItem
            label={
              <div className={styles.labelWrapper}>
                <Image src="/icons/sms.svg" alt="sms" width={18} height={18} />
                <div className={styles.labelText}>Email:</div>
              </div>
            }
            value={email}
          />
        </div>
        <div className={styles.infoItemWrapper}>
          <ProfileInfoItem
            label={
              <div className={styles.labelWrapper}>
                <Image
                  src="/icons/call.svg"
                  alt="phone"
                  width={18}
                  height={18}
                />
                <div className={styles.labelText}>Phone Number:</div>
              </div>
            }
            value={phone}
          />
        </div>
      </div>
    </div>
  );
}
