import Image from "next/image";
import type { CSSProperties } from "react";

type Props = {
  active?: boolean;
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
};

export default function MoreIcon({
  active = false,
  className,
  style,
  width = 20,
  height = 20,
}: Props): JSX.Element {
  const src = "/icons/more.svg";
  return (
    <Image
      width={width}
      height={height}
      src={src}
      alt={active ? "more-active" : "more"}
      className={className}
      style={style}
    />
  );
}
