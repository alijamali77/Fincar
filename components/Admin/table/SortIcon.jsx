import {ArrowDownward, ArrowUpward} from "@material-ui/icons";
import React from "react";

export default function SortIcon({desc}){
    if (desc === 'asc')
        return <ArrowDownward/>
    else if (desc === 'desc')
        return <ArrowUpward/>
    else
        return ''
}