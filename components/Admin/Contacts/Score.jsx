import {Chip} from "@material-tailwind/react";
import React from "react";

export default function ({score, isPinned}) {
    if (score === undefined) return ''

    const colorClasses = (score) => {
        if (score < 70)
            return `text-[#004689] bg-[#D5E3FF] ${isPinned ? 'border border-[#004689]' : ''}`
        else if (70 <= score && score < 89)
            return `text-[#614000] bg-[#FFDDB0] ${isPinned ? 'border border-[#614000]' : ''}`
        else if (90 <= score)
            return `text-[#AC3231] bg-[#FFDAD7] border border-brandRed-100 ${isPinned ? 'border border-[#AC3231]' : ''}`
    }

    return (
        <Chip
            variant={'filled'}
            value={score}
            size={'md'}
            className={`flex flex-col items-center content-center justify-center w-9 h-9 text-base rounded-full normal-case ${colorClasses(score)}`}
        />
    )
}