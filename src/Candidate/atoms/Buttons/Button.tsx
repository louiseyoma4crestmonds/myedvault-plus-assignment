import classNames from "classnames";
import Image from "next/image";
import { ButtonProps } from "./Button.types";
import styles from "./Button.module.css";

function Button(props: ButtonProps): JSX.Element {
  const {
    variant = "primary",
    width = "normal",
    disabled = false,
    onClick,
    children,
    image,
    status,
    id = "general",
  } = props;

  const btnClassName = classNames({
    [styles.buttonObject]: true,
    [styles.buttonObjectWidthNormal]: width === "normal",
    [styles.buttonObjectWidthFit]: width === "full",
    [styles.buttonObjectPrimary]: variant === "primary",
    [styles.buttonObjectSeconday]: variant === "secondary",
    [styles.inactiveButton]: variant === "inactive",
    [styles.activeButton]: variant === "active",
    [styles.completeButton]: variant === "complete",
    [styles.completeButtonInactive]: variant === "completeInactive",
    [styles.retryButton]: variant === "retry",
    [styles.flexibleButton]: variant === "flexible",
    [styles.inprogressButton]: variant === "inprogress",
    [styles.startButton]: variant === "start",
    [styles.startButton2]: variant === "start2",
    [styles.errorButton]: variant === "errorButton",
    [styles.flexibleButton]: variant === "flexible",
    [styles.cancelButton]: variant === "cancel",
    [styles.flexibleButton1]: variant === "flexible1",
    [styles.flexibleButtonMobile]: variant === "flexibleButtonMobile",
    [styles.flexibleButtonSecondary]: variant === "flexibleButtonSecondary",
    [styles.secondaryRed500]: variant === "secondaryRed500",
  });

  const handleOnClick = () => onClick;

  return (
    <button
      type="button"
      className={btnClassName}
      onClick={handleOnClick()}
      disabled={disabled}
      id={id}
    >
      {children}
      {status === "NOT STARTED" ? (
        <span className="flex">
          {" "}
          {/* <img src={image} alt="lock" className="" /> */}
          <Image src={image} width={13} height={13} alt="not started" />{" "}
        </span>
      ) : (
        ""
      )}
    </button>
  );
}
export default Button;
