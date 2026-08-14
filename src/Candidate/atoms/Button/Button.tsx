import classNames from "classnames";
import { ButtonProps } from "./Button.types";
import styles from "./Button.module.css";

function Button(props: ButtonProps): JSX.Element {
  const {
    variant = "primary",
    width = "normal",
    disabled = false,
    type = "button",
    id = "general",
    onClick,
    children,
  } = props;

  const btnClassName = classNames({
    [styles.btn]: true,
    [styles.btnFull]: width === "full",
    [styles.btnLarge]: width === "large",
    [styles.btnMedium]: width === "medium",
    [styles.btnAuto]: width === "auto",
    [styles.primaryPrimaryTwo500]: variant === "primaryPrimaryTwo500",
    [styles.secondaryPrimaryTwo500]: variant === "secondaryPrimaryTwo500",
    [styles.primaryOrange500]: variant === "primaryOrange500",
    [styles.primaryRed500]: variant === "primaryRed500",
    [styles.secondaryRed500]: variant === "secondaryRed500",
    [styles.primaryBlue800]: variant === "primaryBlue800",
    [styles.secondaryBlue800]: variant === "secondaryBlue800",
    [styles.primaryBlue500]: variant === "primaryBlue500",
    [styles.secondaryBlue500]: variant === "secondaryBlue500",
    [styles.primaryGreen500]: variant === "primaryGreen500",
    [styles.secondaryGreen500]: variant === "secondaryGreen500",
    [styles.secondaryBlackFrame]: variant === "secondaryBlackFrame",
    [styles.blackFrame]: variant === "blackFrame",
    [styles.quizPrimaryBlue500]: variant === "quizPrimaryBlue500",
    [styles.playButton]: variant === "playButton",
  });

  const handleOnClick = () => onClick;

  return (
    <button
      id={id}
      type={type}
      className={btnClassName}
      onClick={handleOnClick()}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;

// import classNames from "classnames";
// import { ButtonProps } from "./Button.types";
// import styles from "./Button.module.css";

// function Button(props: ButtonProps): JSX.Element {
//   const {
//     variant = "primary",
//     width = "normal",
//     disabled = false,
//     type = "button",
//     id = "general",
//     onClick,
//     children,
//   } = props;

//   const btnClassName = classNames({
//     [styles.btn]: true,
//     [styles.btnFull]: width === "full",
//     [styles.btnLarge]: width === "large",
//     [styles.btnMedium]: width === "medium",
//     [styles.btnAuto]: width === "auto",
//     [styles.primaryPrimaryTwo500]: variant === "primaryPrimaryTwo500",
//     [styles.secondaryPrimaryTwo500]: variant === "secondaryPrimaryTwo500",
//     [styles.primaryOrange500]: variant === "primaryOrange500",
//     [styles.primaryRed500]: variant === "primaryRed500",
//     [styles.secondaryRed500]: variant === "secondaryRed500",
//     [styles.primaryBlue800]: variant === "primaryBlue800",
//     [styles.secondaryBlue800]: variant === "secondaryBlue800",
//     [styles.primaryBlue500]: variant === "primaryBlue500",
//     [styles.secondaryBlue500]: variant === "secondaryBlue500",
//     [styles.primaryGreen500]: variant === "primaryGreen500",
//     [styles.secondaryGreen500]: variant === "secondaryGreen500",
//     [styles.disabledBtn]: disabled === true,
//   });

//   const handleOnClick = () => onClick;

//   return (
//     <button
//       id={id}
//       type={type}
//       className={btnClassName}
//       onClick={handleOnClick()}
//       disabled={disabled}
//     >
//       {children}
//     </button>
//   );
// }

// export default Button;
