import Image from "next/image";
import { CloseButtonProps } from "./CloseButton.types";
import styles from "./Closebutton.module.css";

function CloseButton(props: CloseButtonProps): JSX.Element {
  const { onclick, componentControled = "" } = props;

  const handleOnClick = () => {
    onclick();
  };

  return (
    <div
      id="closeButton"
      aria-hidden="true"
      className={styles.buttonObject}
      onClick={() => {
        handleOnClick();
      }}
      onKeyDown={() => {}}
    >
      <Image
        id={`${componentControled}CloseButton`}
        src="/icons/close-circle.svg"
        width={24}
        height={24}
        onClick={() => {
          handleOnClick();
        }}
        alt="close button"
      />
    </div>
  );
}
export default CloseButton;
