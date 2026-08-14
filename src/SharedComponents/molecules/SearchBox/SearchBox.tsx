import React, { useState, useEffect } from "react";
import axios from "axios";
import { endpointUrl } from "src/services/connection";
import SearchIcon from "src/SharedComponents/atoms/SearchIcon";
import { getSessionDetails } from "src/pages/api/user";
import { SearchBoxProps } from "./SearchBox.types";
import styles from "./SearchBox.module.css";

function SearchBox(props: SearchBoxProps) {
  const {
    id,
    placeholder,
    searchEndpointUrl,
    retrieveSearchTerm,
    searchActivated,
    setFoundSearchResults,
  } = props;
  const [token, setToken] = useState<string>();

  // const token = session?.user?.accessToken?.token.token?.userData.data[0].token;
  // const email = session?.user?.accessToken?.token.token?.userData.data[0].email;
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (token === undefined) {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  const getResult = () => {
    const localStorageSearchTerm = localStorage.getItem(
      "localstorageTermToSearch"
    );

    try {
      if (localStorageSearchTerm !== undefined) {
        if (localStorageSearchTerm) {
          const data = {
            search_term: JSON.parse(localStorageSearchTerm),
            email: "email",
          };
          axios
            .post(`${endpointUrl}${searchEndpointUrl}`, data, {
              headers: {
                Authorization: `Token ${"token"}`,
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
    <div id={id} className={styles.searchBox}>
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

      <div className={styles.searchIcon}>
        <div
          onClick={handleClick}
          role="button"
          tabIndex={0}
          onKeyDown={handleClick}
          className={""}
        >
          <SearchIcon usage="inputField" />
        </div>
      </div>
    </div>
  );
}

export default SearchBox;
