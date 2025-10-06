import React, {useEffect, useState} from "react";
import {Button, Card, CardBody, Checkbox, Input, Typography} from "@material-tailwind/react";
import {Search} from "@material-ui/icons";
import {ClearOutlined} from "@mui/icons-material";
import ExportMyClients from "@/components/Admin/Client/ExportMyClients";

export default function ClientFilters({query, applyFilters, children}) {
    const [localFilters, setLocalFilters] = useState({})

    useEffect(() => {
        setLocalFilters(query.filters)
    }, [query.filters]);

    return  (
        <Card className="w-full shadow-sm">
            <CardBody className="p-4">
                {/* First row - Name, Email, and Settlement Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <Input
                        label="Name"
                        placeholder="Enter client name"
                        value={localFilters.name || ''}
                        onChange={(e) => {
                            setLocalFilters((prevState) => ({
                                ...prevState,
                                name: e.target.value
                            }))
                        }}
                    />

                    <Input
                        label="Email"
                        placeholder="Enter client email"
                        value={localFilters.email || ''}
                        onChange={(e) => {
                            setLocalFilters((prevState) => ({
                                ...prevState,
                                email: e.target.value
                            }))
                        }}
                    />

                    <div className="flex items-center">
                        <Checkbox
                            id="is-unsettled"
                            checked={localFilters.is_unsettled === "1"}
                            onChange={(e) => {
                                setLocalFilters((prevState) => ({
                                    ...prevState,
                                    is_unsettled: e.target.checked ? "1" : "0"
                                }))
                            }}
                            className="checked:bg-brandBlue h-5 w-5"
                            label={
                                <Typography className="font-medium">
                                    Show only unsettled
                                </Typography>
                            }
                        />
                    </div>
                </div>

                {/* Second row - Action buttons */}
                <div className="flex justify-end gap-2">
                    {children}

                    <Button
                        onClick={() => applyFilters({})}
                        size={'sm'}
                        title={'Clear'}
                        className="flex items-center h-fit my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                    >
                        <ClearOutlined/>
                        Clear
                    </Button>

                    <Button
                        onClick={() => applyFilters(localFilters)}
                        size="sm"
                        variant="outlined"
                        color="blue"
                        className="flex items-center h-fit my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                    >
                        <Search className="h-4 w-4" />
                        Search
                    </Button>

                </div>
            </CardBody>
        </Card>
    );
}