import {DownloadOutlined, PushPinOutlined} from "@mui/icons-material";
import {IconButton, Spinner} from "@material-tailwind/react";
import React, {useState, useEffect, useRef} from "react";
import axios from "axios";
import {back_url} from "@/src/enviroments";

export function ExportMyContacts({query}) {

    const [exportStatus, setExportStatus] = useState(null) // null, 'pending', 'processing', 'completed'
    const [exportId, setExportId] = useState(null)
    const [downloadUrl, setDownloadUrl] = useState(null)
    const [filename, setFilename] = useState(null)
    const [isInitiating, setIsInitiating] = useState(false)
    
    const pollIntervalRef = useRef(null)

    // Cleanup polling on component unmount
    useEffect(() => {
        return () => {
            if (pollIntervalRef.current) {
                clearInterval(pollIntervalRef.current);
            }
        };
    }, []);

    // Check for ongoing export on component mount
    useEffect(() => {
        const savedExportId = localStorage.getItem('my_contacts_export_id');
        const savedExportStatus = localStorage.getItem('my_contacts_export_status');
        
        console.log('MyContacts component mounted, checking localStorage:', {
            savedExportId,
            savedExportStatus
        });
        
        if (savedExportId && savedExportStatus && savedExportStatus !== 'completed') {
            const parsedExportId = parseInt(savedExportId);
            console.log('Resuming my contacts export with ID:', parsedExportId);
            setExportId(parsedExportId);
            setExportStatus(savedExportStatus);
            // Resume polling for the ongoing export
            startPolling(parsedExportId);
        }
    }, []);

    const getAuthHeaders = () => {
        const token = localStorage.getItem("admin_token");
        return {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };
    };

    const initiateExport = async () => {
        const headers = getAuthHeaders();
        setIsInitiating(true);
        
        console.log(query);

        const newQuery = {
            search: query.search,
            sort: query.sort,
            ...query.filters
        };

        try {
            const response = await axios.get(`${back_url}/admin/my-contact-csv`, {
                headers: headers,
                params: newQuery,
            });

            const { export_id, status } = response.data;
            console.log('My contacts export initiated successfully:', { export_id, status });
            
            setExportId(export_id);
            setExportStatus(status);
            
            // Save to localStorage for persistence across page refreshes
            localStorage.setItem('my_contacts_export_id', export_id.toString());
            localStorage.setItem('my_contacts_export_status', status);
            
            // Start polling for export status
            startPolling(export_id);
        } catch (error) {
            console.error("Error initiating my contacts export:", error);
        } finally {
            setIsInitiating(false);
        }
    };

    const checkExportStatus = async (exportId) => {
        const headers = getAuthHeaders();
        
        try {
            const response = await axios.get(`${back_url}/admin/export-status/${exportId}`, {
                headers: headers,
            });

            const { status, filename, download_url, export_id } = response.data;
            setExportStatus(status);
            
            // Update localStorage with current status
            localStorage.setItem('my_contacts_export_status', status);
            
            // Ensure export_id is consistent (defensive programming)
            if (export_id && export_id !== exportId) {
                console.warn('My contacts export ID mismatch, updating to:', export_id);
                setExportId(export_id);
                localStorage.setItem('my_contacts_export_id', export_id.toString());
            }
            
            if (status === 'completed') {
                setFilename(filename);
                setDownloadUrl(download_url);
                // Stop polling when completed
                if (pollIntervalRef.current) {
                    clearInterval(pollIntervalRef.current);
                    pollIntervalRef.current = null;
                }
                // Auto-download the file using the export_id from response
                const downloadExportId = export_id || exportId;
                console.log('Starting my contacts download with export ID:', downloadExportId);
                setTimeout(() => {
                    downloadFileAndReset(filename, downloadExportId);
                }, 500); // Small delay to ensure UI updates
            }
        } catch (error) {
            console.error("Error checking my contacts export status:", error);
            
            // If 404, the export doesn't exist anymore - reset everything
            if (error.response && error.response.status === 404) {
                console.warn("My contacts export not found (404), resetting export state");
                resetExport();
                return;
            }
            
            // Stop polling on other errors
            if (pollIntervalRef.current) {
                clearInterval(pollIntervalRef.current);
                pollIntervalRef.current = null;
            }
        }
    };

    const startPolling = (exportId) => {
        // Clear any existing polling
        if (pollIntervalRef.current) {
            clearInterval(pollIntervalRef.current);
        }
        
        // Poll every 3 seconds
        pollIntervalRef.current = setInterval(() => {
            checkExportStatus(exportId);
        }, 3000);
    };

    const downloadFile = async (downloadFilename = null, downloadExportId = null) => {
        const headers = getAuthHeaders();
        const useExportId = downloadExportId || exportId;
        
        console.log('MyContacts downloadFile called with:', {
            downloadFilename,
            downloadExportId,
            exportIdState: exportId,
            useExportId
        });
        
        if (!useExportId) {
            console.error("No export ID available for my contacts download");
            return;
        }
        
        try {
            console.log('Making my contacts download request to:', `${back_url}/admin/download-export/${useExportId}`);
            const response = await axios.get(`${back_url}/admin/download-export/${useExportId}`, {
                headers: headers,
                responseType: "blob",
            });

            // Create a blob from the response
            const blob = new Blob([response.data], { type: "text/csv" });

            // Create a download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", downloadFilename || filename || "my-contacts.csv");
            document.body.appendChild(link);
            link.click();

            // Cleanup
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading my contacts file:", error);
        }
    };

    const downloadFileAndReset = async (downloadFilename, downloadExportId = null) => {
        await downloadFile(downloadFilename, downloadExportId);
        resetExport();
    };

    const handleExportAction = () => {
        if (exportStatus === null) {
            initiateExport();
        }
        // No action needed for other states - they are handled automatically
    };

    const resetExport = () => {
        setExportStatus(null);
        setExportId(null);
        setDownloadUrl(null);
        setFilename(null);
        
        // Clear localStorage
        localStorage.removeItem('my_contacts_export_id');
        localStorage.removeItem('my_contacts_export_status');
        
        if (pollIntervalRef.current) {
            clearInterval(pollIntervalRef.current);
            pollIntervalRef.current = null;
        }
    };

    const getButtonTitle = () => {
        switch (exportStatus) {
            case 'pending':
                return 'Export queued for processing...';
            case 'processing':
                return 'Export is being processed...';
            case 'completed':
                return 'Download CSV file';
            default:
                return 'Export as CSV';
        }
    };

    const isButtonDisabled = isInitiating || exportStatus === 'pending' || exportStatus === 'processing';

    return (
        <IconButton
            onClick={handleExportAction}
            variant={'text'}
            size={'lg'}
            disabled={isButtonDisabled}
            title={getButtonTitle()}
            className="flex items-center max-h-full h-full my-0 gap-2 w-20 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2"
        >
            {
                (isInitiating || exportStatus === 'pending' || exportStatus === 'processing') ?
                    <Spinner color={'white'} className={'text-brandBlue'}></Spinner>
                    :
                    <DownloadOutlined/>
            }
        </IconButton>
    )
}