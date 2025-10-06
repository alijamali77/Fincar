import {Spinner} from "@material-tailwind/react";


export default function LoadingResults() {
    return (
        <div className={'flex flex-col gap-4 align-middle justify-center'}>
            <Spinner color={"white"} className={'text-brandBlue h-12 w-full align-middle justify-center'}/>
            <div className={'text-brandZinc-500 font-medium'}>Loading Results</div>
        </div>
     );
}