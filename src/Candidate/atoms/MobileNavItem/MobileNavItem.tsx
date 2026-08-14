import Router, { useRouter } from "next/router";
import classNames from "classnames";

// import { useSession } from "next-auth/react";
// import { revokeToken } from "../../pages/api/user";

import { ItemLinkProps } from "./MobileNavItem.types";
import ProfileIcon from "../Icons/Profile";
import styles from "./MobileNavItem.module.css";
import ActiveProfileIcon from "../Icons/ActiveProfile";

function MobileNavItem(props: ItemLinkProps) {
  const { href, label, userToken } = props;
  const router = useRouter();
  // const { data: session } = useSession();

  const isActive = router.pathname === href;

  const linkClassName = classNames({
    [styles.navLink]: true,
    [styles.navLinkActive]: isActive,
  });

  return (
    <div className={styles.mobileNavItemWrapper}>
      <div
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
        ) : null}
      </div>
    </div>
  );
}

export default MobileNavItem;
