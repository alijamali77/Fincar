import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faSearch} from "@fortawesome/free-solid-svg-icons";

function SearchBar({searchedValue, onChange, search, placeholder}) {
    return (
        <div
            className={`h-[56px] flex items-center border rounded-lg ps-4 p-2 gap-4 flex-1`}
        >
            <FontAwesomeIcon
                icon={faSearch}
                className="text-brandZinc-500 text-20px"
            ></FontAwesomeIcon>
            <input
                className="focus:outline-none rounded-4px flex-1 text-black font-medium text-16px  placeholder:text-15px  placeholder:text-brandZinc-500"
                name="name"
                value={searchedValue}
                placeholder={placeholder}
                onChange={(e) => {
                    onChange(e.target.value)
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        search();
                    }
                }}
            />
        </div>
    );
}

export default SearchBar;
