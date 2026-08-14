import Image from "next/image";
import styles from "./RecentActtivityEmptyState.module.css";

export default function RecentActtivityEmptyState(): JSX.Element {
  return (
    <div className="inline-flex flex-col justify-center items-center gap-4">
      <div className="w-40 h-40 relative rounded-3xl">
        <Image
          src="/icons/emptyactivity.svg"
          alt="Empty Activity"
          width={160}
          height={160}
        />
      </div>
      <div className={styles.style1}>You have No activities yet.</div>
    </div>
  );
}
