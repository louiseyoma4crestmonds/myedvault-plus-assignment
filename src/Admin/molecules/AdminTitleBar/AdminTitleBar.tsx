import UserProfileMenu from "../UserProfileMenu";
import styles from "./AdminTitleBar.module.css";

type AdminTitleBarProps = {
  isMobile: boolean;
};

function AdminTitleBar(props: AdminTitleBarProps): JSX.Element {
  const { isMobile } = props;

  return (
    <div className={styles.frame}>
      <div className={styles.appTitle}>Crestlearn Administrator</div>
      {!isMobile && (
        <div className="self-center">
          <UserProfileMenu
            isMobile={isMobile}
            // email={session?.user.user.token.token.email}
            // profileImage={
            //   session?.user.user.token.token.userImage.includes("default")
            //     ? ""
            //     : session?.user.user.token.token.userImage
            // }
            email={"paul.effiong@crestagile.com"}
            profileImage={""}
          />
        </div>
      )}
    </div>
  );
}

export default AdminTitleBar;
