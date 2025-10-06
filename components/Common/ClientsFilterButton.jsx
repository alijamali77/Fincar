import {Badge, Button} from "@material-tailwind/react";
import {FilterList} from "@material-ui/icons";
import React from "react";

const containerProps= {
    className: 'h-full'
}

function ClientFilterButton({ type, disabled, onClick, children, filtersNumber=0 }) {
    return (
        <Badge containerProps={containerProps} invisible={filtersNumber===0} content={filtersNumber} className="bg-brandAmber font-bold text-20px text-white">
            <Button
                onClick={onClick}
                size="sm"
                variant="outlined"
                color="blue"
                className="flex items-center h-fit w-full my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
            >
                <FilterList className={'h-4 w-4'}/>
                {children}
            </Button>
        </Badge>
    );
}

export default ClientFilterButton;
