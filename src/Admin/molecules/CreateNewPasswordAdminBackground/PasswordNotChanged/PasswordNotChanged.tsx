import router from "next/router";
import Button from "@/admin/atoms/Button";
import Backdrop from "../../Backdrop";
import styles from "./PasswordNotChanged.module.css";

type PasswordNotChangedProps = {
  setDisplayModal: () => void;
};
function PasswordNotChanged(props: PasswordNotChangedProps): JSX.Element {
  const { setDisplayModal } = props;

  return (
    <Backdrop>
      <div className={styles.frame}>
        <img
          src="/icons/password-not-changed.svg"
          className="w-[84px] h-[79px] phone:w-[64px] phone:h-[64px]"
          alt="password"
        />
        <div className="text-[30px] phone:text-[20px] font-bold text-[#4856DD]">
          {" "}
          Password Not Changed!
        </div>
        <div className="w-[60%] phone:w-full phone:px-6 phone:text-[14px] text-[16px] text-center leading-[150%] text-[#555555]">
          You&apos;ve entered your current password as the new one. Your new
          password must be different from the one you&apos;re already using.
        </div>
        <div className={styles.buttonArea}>
          <Button
            variant="landing-secondary2"
            onClick={() => {
              router.replace("/admin-portal/onboarding/sign-in");
            }}
          >
            <p className="w-full h-full py-6 flex items-center justify-center">
              Back to Sign in
            </p>
          </Button>
          <Button
            variant="landing-primary2"
            onClick={() => {
              setDisplayModal();
            }}
          >
            <p className="w-full h-full py-6 flex items-center justify-center">
              Retry New Password
            </p>
          </Button>
        </div>
      </div>
    </Backdrop>
  );
}

export default PasswordNotChanged;
