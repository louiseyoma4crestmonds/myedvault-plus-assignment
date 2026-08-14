import Image from "next/image";

export default function TickIcon(): JSX.Element {
  return (
    <Image
      width={96}
      height={96}
      alt="Tick Icon"
      src="/icons/tick-square.svg"
    />
  );
}
