import {DownloadOutlined, PushPinOutlined} from "@mui/icons-material";
import {Button, IconButton, Spinner} from "@material-tailwind/react";
import React, {useState} from "react";
import axios from "axios";
import {back_url} from "@/src/enviroments";

export function ExportPipelineReport({query}) {

    const [isDownloading, setIsDownloading] = useState(false)

    const download = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        setIsDownloading(true);

        const newQuery = {
            ...query.filters
        }

        try {
            const response = await axios.get(`${back_url}/admin/current-pipeline-report/export`, {
                headers: headers,
                params: newQuery,
                responseType: "blob", // Important for handling binary data
            });

            // Create a blob from the response
            const blob = new Blob([response.data], { type: "text/csv" });

            // Create a download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "pipeline.csv"); // Set the file name
            document.body.appendChild(link);
            link.click();

            // Cleanup
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading the file:", error);
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <Button
            onClick={() => download()}
            variant={'text'}
            size={'sm'}
            disabled={isDownloading}
            title={'Export as CSV'}
            className="flex items-center h-full my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue min-w-[100px]"
        >
            {
                isDownloading ?
                    <div className="w-full flex justify-center">
                        <Spinner color={'white'} className={'text-brandBlue'}/>
                    </div>
                    :
                    <>
                        <DownloadOutlined/>
                        Export
                    </>
            }
        </Button>
    )
}