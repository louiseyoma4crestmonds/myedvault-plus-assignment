import Image from "next/image";
import React from "react";

import Backdrop from "../../atoms/Backdrop";
import { SavedCardProps } from "./SavedCard.types";
import boxedRightTick from "../../../public/icons/boxedRightTick.svg";

function SavedCard(props: SavedCardProps) {
  const { showSavedModal = "false", message } = props;

  return (
    <div className={showSavedModal === false ? "hidden" : "block"}>
      <Backdrop />
      <div className="w-full flex flex-col place-content-center py-16">
        <div className="self-center w-full flex place-content-center">
          <Image src={boxedRightTick} width={96} height={96} alt="Success" />
        </div>

        <div className="self-center text-2xl font-medium">{message}</div>
      </div>
    </div>
  );
}

export default SavedCard;
