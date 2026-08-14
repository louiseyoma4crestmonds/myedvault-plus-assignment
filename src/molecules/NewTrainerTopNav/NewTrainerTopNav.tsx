import ArrowDown from "@/atoms/ArrowDown";
import EdvaultLogo from "@/atoms/EdvaultLogo/EdvaultLogo";
import LogoutButton from "@/atoms/LogoutButton";
import NotificationIcon from "@/molecules/NotificationIcon/NotificationIcon";
import ProfileImage from "@/atoms/ProfileImage";
import ProfileName from "@/atoms/ProfileName";
import { useState, useEffect, useRef } from "react";
import Notification from "@/organisms/Notification/Notification";
import styles from "./NavTrainerTopNav.module.css";

export default function NewTrainerTopNav(): JSX.Element {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.topstyle}>
      <EdvaultLogo />

      <div className={styles.topstyle2}>
        <div className="relative flex items-center justify-center">
          <NotificationIcon onClick={toggleNotification} />
          {isNotificationOpen && <Notification onClose={toggleNotification} />}
        </div>
        <div className={styles.topstyle3}>
          <div className={styles.topstyle4}>
            <ProfileImage />
            <ProfileName />
          </div>
          <div ref={dropdownRef} className="relative">
            <ArrowDown onClick={toggleDropdown} data-cy="nav-arrow-down" />
            {isDropdownOpen && (
              <div className={styles.dropdown}>
                <LogoutButton
                  className={`${styles.dropdownItem} ${styles.logoutItem}`}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
