import Image from "next/image";

export default function ChatReturnUserIcon(): JSX.Element {
  return (
    <Image
      src="/icons/welcomeback.svg"
      alt="chat return"
      width={70}
      height={70}
    />
  );
}
