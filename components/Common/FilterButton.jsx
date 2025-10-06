import {Badge} from "@material-tailwind/react";
import {FilterList} from "@material-ui/icons";

const containerProps= {
    className: 'w-full md:w-36 h-full'
}

function FilterButton({ type, disabled, onClick, children, filtersNumber=0 }) {
    return (
        <Badge containerProps={containerProps} invisible={filtersNumber===0} content={filtersNumber} className="bg-brandAmber font-bold text-20px text-white">
            <button
                onClick={onClick}
                className={`rounded-4px h-[56px] order-2 lg:order-1 tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px flex justify-center items-center w-full`}
            >
                <FilterList className={'mr-2'}/>
                {children}
            </button>
        </Badge>
    );
}

export default FilterButton;
