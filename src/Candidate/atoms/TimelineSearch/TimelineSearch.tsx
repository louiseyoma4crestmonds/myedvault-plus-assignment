import Image from "next/image";
import styles from "./TimelineSearch.module.css";

import search from "../../../public/icons/search.svg";

function TimelineSearch() {
  return (
    <div className={styles.searchContainer}>
      <Image
        src={search}
        className={styles.searchImage}
        width={15}
        height={15}
        alt="search"
      />
      <input
        type="text"
        className={styles.searchInput}
        placeholder="Search for"
      />
    </div>
  );
}

export default TimelineSearch;
