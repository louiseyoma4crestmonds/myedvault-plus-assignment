import { signOut, useSession } from "next-auth/react";
import { destroyCookie } from "nookies";
import Button from "src/Candidate/atoms/Button";
import Backdrop from "../Backdrop";
import { ConfrimLogoutModalProps } from "./ConfirmLogoutModal.types";
import styles from "./ConfirmLogoutModal.module.css";

function ConfirmLogoutModal(props: ConfrimLogoutModalProps): JSX.Element {
  const { setShowConfirmBox } = props;
  const { data: session } = useSession();

  const signUserOut = () => {
    signOut({ redirect: false, callbackUrl: "/logout" });
    destroyCookie(null, "csrftoken");
    destroyCookie(null, "__Secure-next-auth.callback-url");
    destroyCookie(null, "consentPolicy");
    destroyCookie(null, "__Host-next-auth.csrf-token");
    destroyCookie(null, "next-auth.session-token");
  };

  return (
    <Backdrop>
      <div className={styles.frame}>
        <div className="p-8 bg-white w-2/6 phone:w-full rounded">
          <div className="space-y-3">
            <div className="w-full text-center text-xl font-bold text-black700">
              Log out
            </div>
            <div className="w-full text-center text-sm font-normal text-white800">
              Are you sure you would like to log out? or can as well click on
              &quot;No&quot; to return to the previous screen.
            </div>
          </div>

          <div className="w-full mt-9 mb-2 flex gap-x-4 place-content-center">
            <Button
              variant="primaryPrimaryTwo500"
              onClick={() => {
                setShowConfirmBox(false);
              }}
            >
              No
            </Button>
            <Button
              variant="primaryPrimaryTwo500"
              onClick={() => {
                if (session) {
                  signOut({ redirect: false, callbackUrl: "/logout" });
                  signUserOut();
                }
              }}
            >
              Yes
            </Button>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default ConfirmLogoutModal;
