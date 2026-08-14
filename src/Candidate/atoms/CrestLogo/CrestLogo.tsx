import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./CrestLogo.module.css";

function CrestLogo(): JSX.Element {
  return (
    <div className={styles.frame}>
      <Link href="/">
        <Image
          src="/images/saas-logo.svg"
          alt="Crest Learn"
          width={140}
          height={26}
          className={styles.sidebarBrand}
        />
      </Link>
    </div>
  );
}
export default CrestLogo;
