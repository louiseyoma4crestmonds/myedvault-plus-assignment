import React from "react";
import Image from "next/image";

interface WhiteArrowLeftProps {
  onClick?: () => void;
}

export default function WhiteArrowLeft({ onClick }: WhiteArrowLeftProps) {
  return (
    <Image
      src="/icons/white-arrow-right.svg"
      alt="white arrow left"
      width={56}
      height={56}
      onClick={onClick}
      className="cursor-pointer scale-x-[-1]"
    />
  );
}
