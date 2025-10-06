import React from "react";
import { Button, IconButton } from "@material-tailwind/react";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@mui/icons-material";

export function NewPaginationBarStyle({
                                     currentPage,
                                     onPageChange,
                                     totalPages,
                                 }) {
    // Calculate the range of pages to show
    const getPageRange = () => {
        const delta = 2; // Number of pages to show on each side of current page
        let rangeWithDots = [];

        // Handle small number of pages
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) {
                rangeWithDots.push(i);
            }
            return rangeWithDots;
        }

        // Always include first page
        rangeWithDots.push(1);

        // Calculate the range around current page
        let leftBound = Math.max(2, currentPage - delta);
        let rightBound = Math.min(totalPages - 1, currentPage + delta);

        // Add dots after first page if needed
        if (leftBound > 2) {
            rangeWithDots.push('...');
        }

        // Add the middle range of numbers
        for (let i = leftBound; i <= rightBound; i++) {
            rangeWithDots.push(i);
        }

        // Add dots before last page if needed
        if (rightBound < totalPages - 1) {
            rangeWithDots.push('...');
        }

        // Always include last page
        if (rightBound < totalPages) {
            rangeWithDots.push(totalPages);
        }

        return rangeWithDots;
    };

    const next = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const prev = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const getItemProps = (pageNum) => ({
        variant: currentPage === pageNum ? "filled" : "outlined",
        color: "blue",
        className: currentPage === pageNum
            ? "bg-brandBlue text-white hover:bg-brandBlue-600"
            : "text-brandBlue border-brandBlue hover:bg-brandBlue-50",
    });

    return (
        <div className="flex items-center gap-4">
            {/* Previous Button */}
            <Button
                variant="text"
                className="flex items-center gap-2 text-brandBlue"
                onClick={prev}
                disabled={currentPage === 1}
            >
                <ArrowLeftOutlined className="h-4 w-4" />
                Previous
            </Button>

            {/* Page Numbers and Dots */}
            <div className="flex items-center gap-2">
                {getPageRange().map((pageNum, idx) => {
                    if (pageNum === '...') {
                        return (
                            <span
                                key={`dots-${idx}`}
                                className="text-brandBlue px-2"
                            >
                                ⋯
                            </span>
                        );
                    }
                    return (
                        <IconButton
                            key={pageNum}
                            {...getItemProps(pageNum)}
                            onClick={() => onPageChange(pageNum)}
                        >
                            {pageNum}
                        </IconButton>
                    );
                })}
            </div>

            {/* Next Button */}
            <Button
                variant="text"
                className="flex items-center gap-2 text-brandBlue"
                onClick={next}
                disabled={currentPage === totalPages}
            >
                Next
                <ArrowRightOutlined className="h-4 w-4" />
            </Button>
        </div>
    );
}