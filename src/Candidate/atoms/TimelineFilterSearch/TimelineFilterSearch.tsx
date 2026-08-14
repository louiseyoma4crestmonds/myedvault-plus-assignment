import FilterOptions from "src/Candidate/molecules/FilterOptions";
import TimelineSearch from "../TimelineSearch";
import styles from "./TimelineFilterSearch.module.css";

function TimelineFilterSearch() {
  return (
    <div className={styles.timelineFilterSearchContainer}>
      <FilterOptions />
      <TimelineSearch />
    </div>
  );
}

export default TimelineFilterSearch;
