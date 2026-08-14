import React, { useState, useEffect, useRef } from "react";
import Router from "next/router";
import { signOut, useSession } from "next-auth/react";
import { destroyCookie } from "nookies";
import {
  revokeToken,
  getSessionDetails,
  getUserByEmail,
} from "src/pages/api/user";
import classnames from "classnames";
import { useOnClickOutside } from "usehooks-ts";
import ProfileImage from "src/Candidate/atoms/ProfileImage";
import { UserProfileMenuProps } from "./UserProfileMenu.types";

import styles from "./UserProfileMenu.module.css";
import PortalSwitch from "../PortalSwitch";

function UserProfileMenu(props: UserProfileMenuProps) {
  // const [userInformation, setUserInformation] = useState<any>([]);
  const [profilePicture, setProfilePicture] = useState<any>("");

  useEffect(() => {
    getSessionDetails().then((response: any) => {
      // setUserInformation(response?.user.user.token.token.userData.data[0].user);
      getUserByEmail(
        response?.user.user.token.token.userData.data[0].token,
        response?.user.user.token.token.userData.data[0].user.email
      ).then((res: any) => {
        // setUserInformation(res?.data?.data);
        setProfilePicture(res?.data?.data?.profile_image);
      });
    });
  }, []);

  const { data: session } = useSession();
  const { name, usedOnAdminPortal } = props;
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showMenu, setShowMenu] = useState<boolean>(false);

  const signUserOut = () => {
    revokeToken(session?.user.user.token.token.email);

    signOut({ redirect: false, callbackUrl: "/logout" });
    destroyCookie(null, "csrftoken");
    destroyCookie(null, "__Secure-next-auth.callback-url");
    destroyCookie(null, "consentPolicy");
    destroyCookie(null, "__Host-next-auth.csrf-token");
    destroyCookie(null, "next-auth.session-token");
  };

  useOnClickOutside(dropdownRef, () => setShowMenu(false));

  const renderProfileDropdownMenu = () => (
    <div
      className={classnames({
        [styles.userProfileDropdownMenu]: true,
        [styles.userProfileDropdownMenuOpen]: showMenu,
      })}
      role="menu"
      aria-orientation="vertical"
      aria-labelledby="menu-button"
      tabIndex={-1}
    >
      <div className="py-1" role="none">
        <div
          onClick={() => {
            Router.push({ pathname: "/profile" });
          }}
          role="button"
          tabIndex={0}
          onKeyDown={() => {
            Router.push({ pathname: "/profile" });
          }}
          className="flex justify-between gap-x-2 text-gray-700 block px-4 py-2 text-sm border-b hover:bg-slate-50 "
        >
          <div className="flex gap-x-2">
            <ProfileImage imageUrl={profilePicture} />
            <div className="flex flex-col pl-3 justify-center font-bold">
              <span className="" id={`utility${name}`}>
                {name}
              </span>
            </div>
          </div>

          <div className="self-center">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M5.83579 11.7655C5.68581 11.6155 5.60156 11.4121 5.60156 11.1999C5.60156 10.9878 5.68581 10.7844 5.83579 10.6343L8.47019 7.99994L5.83579 5.36554C5.69007 5.21465 5.60943 5.01257 5.61125 4.80281C5.61307 4.59306 5.69721 4.39241 5.84554 4.24408C5.99386 4.09575 6.19451 4.01162 6.40427 4.0098C6.61403 4.00797 6.81611 4.08861 6.96699 4.23434L10.167 7.43434C10.317 7.58436 10.4012 7.7878 10.4012 7.99994C10.4012 8.21207 10.317 8.41551 10.167 8.56554L6.96699 11.7655C6.81697 11.9155 6.61352 11.9998 6.40139 11.9998C6.18926 11.9998 5.98581 11.9155 5.83579 11.7655Z"
                fill="#434343"
              />
            </svg>
          </div>
        </div>
        <div className="text-gray-700 px-4 py-2 text-sm border-b hover:bg-slate-50 laptop:hidden">
          <PortalSwitch usedOnAdminPortal={usedOnAdminPortal} userIsAdmin />
        </div>

        <div
          className="w-full text-red500 flex gap-x-2  px-4 py-2 text-sm  cursor-pointer"
          role="menuitem"
          tabIndex={-1}
          id="menu-item-logout"
          onClick={() => {
            if (session) {
              revokeToken(session?.user.user.token.token.email);
              signOut({ redirect: false, callbackUrl: "/logout" });
            }
          }}
          onKeyDown={() => {
            if (session) {
              revokeToken(session?.user.user.token.token.email);
              signUserOut();
            }
          }}
        >
          <div>
            <svg
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.93359 5.54016C6.14026 3.14016 7.37359 2.16016 10.0736 2.16016H10.1603C13.1403 2.16016 14.3336 3.35349 14.3336 6.33349V10.6802C14.3336 13.6602 13.1403 14.8535 10.1603 14.8535H10.0736C7.39359 14.8535 6.16026 13.8868 5.94026 11.5268"
                stroke="#FF2728"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.0007 8.5H2.41406"
                stroke="#FF2728"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3.9013 6.2666L1.66797 8.49994L3.9013 10.7333"
                stroke="#FF2728"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>Logout</div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={dropdownRef}
      className={styles.userProfileMenuContainer}
      role="button"
      tabIndex={0}
      onKeyDown={() => {}}
      onClick={() => setShowMenu(!showMenu)}
    >
      <ProfileImage imageUrl={profilePicture} />
      <div className="flex flex-col pl-3 justify-center font-bold">
        <span className="phone:hidden" id={`utility${name}`}>
          {name}
        </span>
      </div>
      <div className={styles.userProfileMenuToggle}>
        <button
          type="button"
          className={styles.userProfileMenuToggleButton}
          data-dropdown-toggle="dropdown"
        >
          <svg
            className={classnames({
              [styles.userProfileMenuToggleButtonIcon]: true,
              [styles.userProfileMenuToggleButtonIconOpen]: showMenu,
            })}
            id="userProfileArrowSwitch"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {renderProfileDropdownMenu()}
      </div>
    </div>
  );
}

export default UserProfileMenu;
