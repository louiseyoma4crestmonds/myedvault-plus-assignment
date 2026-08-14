import Image from "next/image";
import Link from "next/link";
import CrestlearnNavArea from "../CrestlearnNavArea";
import styles from "./AppHeader.module.css";

type AppHeaderProps = {
  score: number;
  userName: string;
  role: string;
};

function AppHeader(props: AppHeaderProps): JSX.Element {
  const { score, userName, role } = props;

  return (
    <div className={styles.titleArea}>
      <Link href="/">
        <a>
          <Image
            src="/logo-light.svg"
            alt="MyEdVault"
            width={166}
            height={37}
          />
        </a>
      </Link>
      <CrestlearnNavArea
        userScore={score}
        userName={userName}
        userRole={role}
      />
    </div>
  );
}

export default AppHeader;
