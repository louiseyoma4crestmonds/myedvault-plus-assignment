import { useState, useEffect } from "react";
import Router from "next/router";
import RoundedBackIcon from "src/Candidate/atoms/Icons/RoundedBackIcon";
import styles from "./Banner.module.css";
import SearchBox from "../SearchBox";
import { BannerProps } from "./Banner.types";

function Banner(props: BannerProps) {
  const {
    searchActivated,
    transferFoundSearchResults,
    usersGroup,
    bannerTitle,
    hideBackButton = true,
    hideSearchBox = false,
    searchBoxPlaceholder = "",
    searchBoxEndpointUrl = "",
  } = props;
  const [foundSearchItems, setFoundSearchItems] = useState();

  useEffect(() => {
    if (foundSearchItems !== undefined) {
      transferFoundSearchResults(foundSearchItems);
    }
  });
  return (
    <div>
      <div
        className={
          hideSearchBox
            ? `${styles.banner} gap-y-0`
            : `${styles.banner} gap-y-6`
        }
      >
        <div className="flex gap-x-1 ">
          {hideBackButton ? (
            <div />
          ) : (
            <div
              className="self-center"
              role="button"
              tabIndex={0}
              onKeyDown={() => {
                Router.back();
              }}
              onClick={() => {
                Router.back();
              }}
            >
              <RoundedBackIcon />
            </div>
          )}

          <div className={styles.title}>{bannerTitle}</div>
        </div>

        {hideSearchBox ? (
          <div />
        ) : (
          <div>
            {usersGroup === "FREE" ? (
              ""
            ) : (
              <SearchBox
                setFoundSearchResults={setFoundSearchItems}
                placeholder={searchBoxPlaceholder}
                searchEndpointUrl={searchBoxEndpointUrl}
                searchActivated={searchActivated}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Banner;
