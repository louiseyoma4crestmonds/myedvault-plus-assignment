import Image from "next/image";
import styles from "./SearchBar.module.css";

export default function SearchBar(): JSX.Element {
  return (
    <div className={styles.container}>
      <Image src="/icons/search.svg" alt="Search Icon" width={20} height={20} />
      <input type="text" placeholder="Search here" className={styles.input} />
    </div>
  );
}
