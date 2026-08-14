import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./CompanyLogo.module.css";

function CompanyLogo(): JSX.Element {
  return (
    <div className={styles.frame}>
      <Link href="/">
        <Image
          src="/images/CrestlearnLogo.svg"
          alt="Crest Learn"
          width={166}
          height={37}
          className={styles.sidebarBrand}
        />
      </Link>
    </div>
  );
}
export default CompanyLogo;
