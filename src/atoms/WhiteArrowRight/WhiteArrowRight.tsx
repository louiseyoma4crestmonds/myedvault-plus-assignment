import React from "react";
import Image from "next/image";

interface WhiteArrowRightProps {
  onClick?: () => void;
}

export default function WhiteArrowRight({ onClick }: WhiteArrowRightProps) {
  return (
    <Image
      src="/icons/white-arrow-right.svg"
      alt="white arrow right"
      width={56}
      height={56}
      onClick={onClick}
      className="cursor-pointer"
    />
  );
}
