import React, { useState } from "react";
import { SearchBoxProps } from "./MainSearchBox.types";

function MainSearchBox(props: SearchBoxProps) {
  const { id, placeholder, retrieveSearchTerm } = props;

  const [searchTerm, setSearchTerm] = useState("");

  const handleOnChange = (e: any) => {
    setSearchTerm(e.target.value);
    retrieveSearchTerm(e.target.value);
  };

  return (
    <div
      id={id}
      className="w-[325px] h-[42px] bg-white phone:w-full flex justify-between items-center border border-[#DEDEDE] rounded-lg text-black800 hover:border-blue800 pl-3 pr-4"
    >
      <input
        className="w-full text-sm outline-none bg-transparent"
        type="text"
        placeholder={placeholder}
        onChange={(e) => handleOnChange(e)}
        value={searchTerm}
      />
      {searchTerm === "" ? (
        <span className="shrink-0">
          <img
            src="/icons/searchIconGray.svg"
            className="w-[16px] h-[16px]"
            alt=""
          />
        </span>
      ) : null}
    </div>
  );
}

export default MainSearchBox;
