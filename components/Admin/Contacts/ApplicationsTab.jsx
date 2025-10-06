import React, { useState } from "react";
import { Button } from "@material-tailwind/react";
import { useRouter } from "next/router";
import Link from "next/link";
import useUserApplications from "@/src/hooks/useUserApplications";
import LoadingResults from "@/components/Common/LoadingResults";
import DataTable from "../table/DataTable";
import SortIcon from "../table/SortIcon";
import { IconButton } from "@material-tailwind/react";
import { DownloadOutlined } from "@mui/icons-material";
import { ChevronRightOutlined } from "@mui/icons-material";
import ApplicationListModal from "./applications/ApplicationListModal";
import {back_url} from "@/src/enviroments";
import toast from "react-hot-toast";
import axios from "axios";

export default function ApplicationsTab(props) {
    const router = useRouter()
    const userId = router.query.id;
    const { data, isLoading } = useUserApplications(userId);
    const [isFormsModalOpen, setIsFormsModalOpen] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false)


    const downloadFormAsPDF = async (formId) => {
        const downloadStatus = toast.loading('Downloading PDF...');
        const token = localStorage.getItem("admin_token");
        setIsDownloading(true);

        try {
            const response = await fetch(`${back_url}/admin/submitted-form-pdf-download/${formId}`, {
                method: "GET",
                headers: {
                    accept: "application/pdf", // Expecting a PDF file
                    Authorization: token ? `Bearer ${token}` : "",
                },
            });

            if (!response.ok) {
                throw new Error('Failed to download PDF');
            }

            let fileName = `form-${formId}.pdf`;

            const contentDisposition = response.headers.get('content-disposition');
            if (contentDisposition) {
                const fileNameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                if (fileNameMatch && fileNameMatch[1]) {
                    fileName = fileNameMatch[1].replace(/['"]/g, '');
                }
            }

            const blob = await response.blob(); // Correctly parse the response as a blob

            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = fileName;

            document.body.appendChild(link);
            link.click();

            setTimeout(() => {
                window.URL.revokeObjectURL(downloadUrl);
                document.body.removeChild(link);
                toast.success('PDF downloaded successfully', {
                    id: downloadStatus,
                });
            }, 100);
        } catch (error) {
            toast.error('Error downloading PDF');
            console.error(error);
        } finally {
            setIsDownloading(false);
        }
    };


    const columns = [
        {
            accessorKey: "index",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                ID
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[50px] whitespace-nowrap`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "form_name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Application
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[200px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "customer_name",
            header: (header) => <div className="w-full min-w-[150px]">
                Customer
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "created_on",
            header: (header) => <div className="min-w-[100px] w-full">
                Created on
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            id: 'pin',
            accessorKey: "id",
            header: () => (
                <div className="inline-flex justify-between w-full">
                    Actions
                </div>
            )
            ,
            cell: (info) => {
                return (
                    <div className="flex items-center gap-2">
                        <IconButton
                            onClick={() => downloadFormAsPDF(info.row.original?.id)} variant="text"
                            disabled={isDownloading}
                        >
                            <DownloadOutlined />
                        </IconButton>
                        <Link href={`/crm/contacts/${userId}/applications/show/${info.row.original?.id}`}>
                            <IconButton variant="text">
                                <ChevronRightOutlined />
                            </IconButton>
                        </Link>
                    </div>
                )
            }
            ,
            enableSorting: false
        },
    ];

    const tableData = data?.data.submitted_forms;

    return (
        <div className="flex flex-col gap-4">
            <div className={'flex flex-row gap-10 justify-between'}>
                <div></div>
                {/* <Link href={`/crm/contacts/${userId}/applications/1`}> */}
                    <Button
                        onClick={()=>{setIsFormsModalOpen(true)}}
                        className="flex px-4 py-3 items-center justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue">
                        Start an application
                    </Button>
                {/* </Link> */}
            </div>

            <div>
                {
                    isLoading ? (
                        <div className="flex justify-center">
                            <LoadingResults /> {/* Optional: Add a loading spinner */}
                        </div>
                    ) : (
                        <DataTable
                            data={tableData}
                            columns={columns}
                            manualSorting={true}
                        />
                    )
                }
            </div>
            <ApplicationListModal userId={userId} open={isFormsModalOpen} closeModal={()=>{setIsFormsModalOpen(false)}} />
        </div>
    )
}