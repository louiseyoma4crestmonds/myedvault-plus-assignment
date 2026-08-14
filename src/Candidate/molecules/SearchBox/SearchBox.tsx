import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { appURL } from "src/services/connection";
import styles from "./SearchBox.module.css";
import { SearchBoxProps } from "./SearchBox.types";

function SearchBox(props: SearchBoxProps) {
  const {
    id,
    placeholder,
    searchEndpointUrl,
    retrieveSearchTerm,
    searchActivated,
    setFoundSearchResults,
    height = "12",
  } = props;
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userToken;
  const email = session?.user.user.token.token.email;
  const [searchTerm, setSearchTerm] = useState("");

  const getResult = () => {
    const localStorageSearchTerm = localStorage.getItem(
      "localstorageTermToSearch"
    );

    try {
      if (localStorageSearchTerm !== undefined) {
        if (localStorageSearchTerm) {
          const data = {
            search_term: JSON.parse(localStorageSearchTerm),
            email: email,
          };
          axios
            .post(`${appURL}${searchEndpointUrl}`, data, {
              headers: {
                Authorization: `Token ${token}`,
              },
            })
            .then((response) => {
              setFoundSearchResults(response.data.data[0]);
              localStorage.setItem(
                "localstorageTermToSearch",
                JSON.stringify(searchTerm)
              );
            })
            .catch((error) => {
              console.log(error);
            });
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getResult();
  }, []);

  const handleOnChange = (e: any) => {
    setSearchTerm(e.target.value);
    if (retrieveSearchTerm !== undefined) {
      retrieveSearchTerm(searchTerm);
    }

    localStorage.setItem(
      "localstorageTermToSearch",
      JSON.stringify(e.target.value)
    );
  };

  const handleClick = (event: any) => {
    getResult();
    searchActivated(true);

    // setActiveTab(id);
    event.preventDefault();
    // setSearchTerm("");
    event.target.blur();
  };

  return (
    <div id={id} className={`${styles.searchBox} h-${height}`}>
      <div className={styles.searchBoxInputDiv}>
        <input
          className={styles.input}
          type="search"
          placeholder={placeholder}
          onChange={(e) => handleOnChange(e)}
          value={searchTerm}
          onKeyDown={(e) =>
            e.code === "Enter" || e.charCode === 13
              ? handleClick(e)
              : console.log("")
          }
        />
      </div>

      <div
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={handleClick}
        className={styles.searchIcon}
      >
        <img
          src="/icons/searchIconGray.svg"
          className="w-[16px] h-[16px]"
          alt="search"
        />
      </div>
    </div>
  );
}

export default SearchBox;
