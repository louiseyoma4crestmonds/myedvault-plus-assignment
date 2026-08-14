import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./CrestLogo.module.css";

function CrestLogo(): JSX.Element {
  return (
    <div className={styles.frame}>
      <Link href="/">
        <Image
          src="/logo-light.svg"
          alt="Crest Learn"
          width={166}
          height={37}
          className={styles.sidebarBrand}
        />
      </Link>
    </div>
  );
}
export default CrestLogo;
