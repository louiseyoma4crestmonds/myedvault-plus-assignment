// import { useRouter } from "next/router";
// import classNames from "classnames";

// import { useSession } from "next-auth/react";
// import { revokeToken } from "../../pages/api/user";

// import { ItemLinkProps } from "./MobileNavItem.types";
// import ProfileIcon from "../Icons/Profile";
// import LogoutIcon from "../Icons/Logout";
import styles from "./MobileNavItem.module.css";
// import ActiveProfileIcon from "../Icons/ActiveProfile";

function MobileNavItem() {
  // const { href } = props;
  // const router = useRouter();
  // const { data: session } = useSession();

  // const isActive = router.pathname === href;

  // const linkClassName = classNames({
  //   [styles.navLink]: true,
  //   [styles.navLinkActive]: isActive,
  // });

  return (
    <div className={styles.mobileNavItemWrapper}>
      {/* <div
        className={`${linkClassName} cursor-pointer`}
        onKeyDown={() => {}}
        role="button"
        tabIndex={0}
        id={`navItem${label?.replaceAll(" ", "")}`}
        onClick={() => {
          Router.push(
            {
              pathname: href,
              query: {
                page: userToken,
              },
            },
            href
          );
        }}
      >
        {label === "Profile" ? (
          isActive ? (
            <ActiveProfileIcon />
          ) : (
            <ProfileIcon />
          )
        ) : label === "Logout" ? (
          <LogoutIcon />
        ) : null}

        <span className={label === "Logout" ? "text-[#C7000A]" : ""}>
          {" "}
          {label}{" "}
        </span>
      </div> */}
    </div>
  );
}

export default MobileNavItem;
