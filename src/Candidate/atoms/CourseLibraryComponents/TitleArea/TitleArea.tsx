import SearchBoxCourseLibrary from "@/sharedComponents/atoms/CourseLibraryComponents/SearchBoxCourseLibrary";
import styles from "./TitleArea.module.css";

type TitleAreaProp = {
  searchValue: string;
  setSearchValue: (arg: string) => void;
};

function TitleArea(props: TitleAreaProp): JSX.Element {
  const { searchValue, setSearchValue } = props;

  return (
    <div className={styles.frame}>
      <span className={styles.title}>Course Library</span>
      <div className={styles.searchArea}>
        <SearchBoxCourseLibrary
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          placeHolder={"Search for a course"}
        />

        {/* <div className={styles.innerSection}>
          <input
            type="text"
            onChange={({ target }) => {
              setSearchValue(target.value);
            }}
            value={searchValue}
            className={styles.searchInput}
            placeholder="Search for a course"
          />
          {searchValue === "" ? (
            <span>
              <img
                src="/icons/searchIconGray.svg"
                className="w-[16px] h-[16px]"
                alt=""
              />
            </span>
          ) : 
           <span onClick={()=>{
             setSearchValue("");
           }}>
              <img
                src='/icons/close-circleSearch.svg'
                className="w-[16px] h-[16px]"
                alt=""
              />
            </span>
          }
        </div> */}
      </div>
    </div>
  );
}

export default TitleArea;
