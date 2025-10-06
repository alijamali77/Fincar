import {SearchOff} from "@mui/icons-material";
import React from "react";

export default function NoSearchResult() {
    return (
        <div className="flex flex-col items-center gap-4">
            <SearchOff style={{fontSize: 40}} className="text-brandBlue"/>
            <div className="text-brandZinc-500 font-medium text-center">
                Sorry, we could not find what you are searching for.
            </div>
        </div>
    );
}