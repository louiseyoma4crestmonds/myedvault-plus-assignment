import styles from "./SearchBoxCourseLibrary.module.css";

type TitleAreaProp = {
  searchValue: string;
  setSearchValue: (arg: string) => void;
  placeHolder: string;
  callBack?: (arg: string) => void;
};

function SearchBoxCourseLibrary(props: TitleAreaProp): JSX.Element {
  const { searchValue, setSearchValue, placeHolder, callBack } = props;

  return (
    <div className={styles.searchArea}>
      <div className={styles.innerSection}>
        <input
          type="text"
          onChange={({ target }) => {
            setSearchValue(target.value);
            if (callBack) {
              callBack(target.value);
            }
          }}
          value={searchValue}
          className={styles.searchInput}
          placeholder={placeHolder}
        />
        {searchValue === "" ? (
          <span>
            <img
              src="/icons/searchIconGray.svg"
              className="w-[16px] h-[16px]"
              alt=""
            />
          </span>
        ) : (
          <span
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={() => {}}
            onClick={() => {
              setSearchValue("");
              if (callBack) {
                callBack("");
              }
            }}
          >
            <img
              src="/icons/close-circleSearch.svg"
              className="w-[16px] h-[16px]"
              alt=""
            />
          </span>
        )}
      </div>
    </div>
  );
}

export default SearchBoxCourseLibrary;
