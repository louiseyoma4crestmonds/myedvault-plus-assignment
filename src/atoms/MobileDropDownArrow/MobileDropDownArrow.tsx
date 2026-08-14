import { useState } from "react";
import Image from "next/image";

interface MobileDropDownArrowProps {
  onClick?: () => void;
}

export default function MobileDropDownArrow({
  onClick,
}: MobileDropDownArrowProps): JSX.Element {
  const [isRotated, setIsRotated] = useState(false);

  const handleClick = () => {
    setIsRotated(!isRotated);
    if (onClick) {
      onClick();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      className="cursor-pointer"
    >
      <Image
        src="/icons/arrowDropDown.svg"
        alt="arrowDropDown"
        width={25}
        height={25}
        className={`transition-transform duration-200 ${isRotated ? "rotate-180" : ""}`}
      />
    </div>
  );
}
