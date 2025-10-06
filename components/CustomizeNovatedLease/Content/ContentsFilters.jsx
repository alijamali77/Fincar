import React, {useEffect, useState} from "react";
import {Button, Card, CardBody} from "@material-tailwind/react";
import {Search} from "@material-ui/icons";
import SelectiveMakes from "@/components/Common/Form/Selective/SelectiveMake";
import SelectiveModels from "@/components/Common/Form/Selective/SelectiveModel";
import useMakes from "@/src/hooks/useMake";
import useModels from "@/src/hooks/useModel";
import {Add} from "@mui/icons-material";

export default function ContentsFilters({children, applyFilters, exportComponent}) {

    const [localFilters, setLocalFilters] = useState({
        auto_make_id: null,
        auto_model_id: null,
    });

    const [makes, setMakes] = useState([]);
    const [models, setModels] = useState([]);
    const [listData, setListData] = useState({});

    const {
        data: Makes,
        isLoading: isMakesLoading,
        isFetching: isMakesFetching,
    } = useMakes();

    const {
        data: Models,
        isLoading: isModelsLoading,
        isFetching: isModelsFetching,
    } = useModels(localFilters?.auto_make_id);

    useEffect(() => {
        if (Makes) {
            setMakes(Makes.data.auto_makes.data);
            setModels(Models?.data.auto_models.data);
            setListData((prev) => ({
                ...prev,
                makes: Makes.data.auto_makes.data,
                models: Models?.data.auto_models.data,
            }));
        }
    }, [Makes, Models]);

    return  (
        <Card className="w-full shadow-sm">
            <CardBody className="flex-row flex gap-2 justify-between p-4">
                {/* First row - Name, Email, and Settlement Status */}
                <div className={'flex flex-row gap-2 w-8/12'}>
                    <div className={'w-1/2'}>
                        <SelectiveMakes
                            type={"Selective"}
                            placeholder={"Make"}
                            formData={localFilters}
                            setFormData={setLocalFilters}
                            listData={listData}
                            setMakes={setMakes}
                            makes={makes}
                        />
                    </div>

                    <div className={'w-1/2'}>
                        <SelectiveModels
                            type={"Selective"}
                            placeholder={"Model"}
                            formData={localFilters}
                            setFormData={setLocalFilters}
                            listData={listData}
                            setModels={setModels}
                            models={models}
                        />
                    </div>
                </div>

                {/* Third row - Action buttons */}
                <div className="flex justify-end gap-2 w-4/12">
                    <Button
                        onClick={() => applyFilters({
                            auto_make_id: localFilters.auto_make_id,
                            auto_model_id: localFilters.auto_model_id,
                        })}
                        size="sm"
                        variant="outlined"
                        color="blue"
                        className="flex items-center w-full h-50px my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                    >
                        <Search className="h-4 w-4"/>
                        Search
                    </Button>

                    {children}

                    {exportComponent}
                </div>
            </CardBody>
        </Card>
    );
}