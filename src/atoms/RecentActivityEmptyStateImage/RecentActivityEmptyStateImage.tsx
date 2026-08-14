import Image from "next/image";

export default function RecentActivityEmptyStateImage(): JSX.Element {
  return (
    <div className="relative rounded-3xl flex items-center justify-center">
      <Image
        src="/icons/recentActivityImage.svg"
        alt="No recent activities"
        width={160}
        height={160}
        className="object-contain"
      />
    </div>
  );
}
