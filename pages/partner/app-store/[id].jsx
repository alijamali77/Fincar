import Head from "next/head";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
    ArrowBack,
    Person,
    Sync,
    CheckCircle,
    Error,
    Schedule,
    Warning,
    People,
    ChevronLeft,
    ChevronRight
} from "@mui/icons-material";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Navbar from "@/components/Partner/Navbar/Navbar";
import useAppConnection from "@/src/hooks/partner/useAppConnection";
import useAppSync from "@/src/hooks/partner/useAppSync";
import useAppSyncStatus from "@/src/hooks/partner/useAppSyncStatus";
import useAppEmployees from "@/src/hooks/partner/useAppEmployees";
import toast from "react-hot-toast";

function AppConnectionPage() {
    const router = useRouter();
    const {id} = router.query;
    const {data, isLoading, isError, error} = useAppConnection(id);
    const [connectionData, setConnectionData] = useState(null);
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncError, setSyncError] = useState(null);

    // Sync hooks
    const syncMutation = useAppSync();
    const {data: syncStatusData, isLoading: syncStatusLoading} = useAppSyncStatus(
        connectionData?.connection_id,
        isSyncing
    );

    const [query, setQuery] = useState({
        page: 1,
    });

    // Employees hook
    const {
        data: employeesData,
        isFetching: employeesLoading,
        isError: employeesError,
        error: employeesErrorData,
        refetch: refetchEmployees // Add this line
    } = useAppEmployees(connectionData?.connection_id, query);

    useEffect(() => {
        if (data?.success && data?.data) {
            setConnectionData(data.data);
        }
    }, [data]);

    // Monitor sync status
    useEffect(() => {
        if (syncStatusData?.success && syncStatusData?.data) {
            const syncData = syncStatusData.data;
            const status = syncData.status;

            console.log('Sync Status Update:', syncData);

            if (status === 'completed') {
                setIsSyncing(false);
                setSyncError(null);
                toast.success('Sync completed successfully!');

                // Refetch employees data when sync completes
                if (refetchEmployees) {
                    console.log('Refetching employees data after successful sync...');
                    refetchEmployees();
                }
            } else if (status === 'failed') {
                setIsSyncing(false);
                toast.error(syncData.error_message || 'Sync failed. Please try again.');
            }
        }
    }, [syncStatusData, refetchEmployees]); // Add refetchEmployees to dependency array

    // Pagination handlers
    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= (employeesData?.pagination?.last_page || 1)) {
            setQuery(prev => ({
                ...prev,
                page: newPage
            }));
        }
    };

    const handlePreviousPage = () => {
        if (employeesData?.pagination?.current_page > 1) {
            handlePageChange(employeesData.pagination.current_page - 1);
        }
    };

    const handleNextPage = () => {
        if (employeesData?.pagination?.current_page < employeesData?.pagination?.last_page) {
            handlePageChange(employeesData.pagination.current_page + 1);
        }
    };

    // Generate page numbers for pagination
    const generatePageNumbers = () => {
        if (!employeesData?.pagination) return [];

        const {current_page, last_page} = employeesData.pagination;
        const pages = [];
        const maxVisiblePages = 5;

        let startPage = Math.max(1, current_page - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(last_page, startPage + maxVisiblePages - 1);

        // Adjust start page if we're near the end
        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return pages;
    };

    // Handle sync button click
    const handleSync = async () => {
        if (!connectionData?.connection_id) {
            toast.error('Connection ID not found');
            return;
        }

        try {
            setIsSyncing(true);
            setSyncError(null);
            const result = await syncMutation.mutateAsync(connectionData.connection_id);

            if (result.success) {
                toast.success('Sync started successfully!');
            } else {
                setIsSyncing(false);
                const errorMessage = result.message || 'Failed to start sync';
                setSyncError(errorMessage);
                toast.error(errorMessage);
            }
        } catch (error) {
            setIsSyncing(false);
            console.error('Sync error:', error);

            let errorMessage = 'Failed to start sync. Please try again.';

            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.response?.data?.error) {
                errorMessage = error.response.data.error;
            } else if (error.message) {
                errorMessage = error.message;
            }

            setSyncError(errorMessage);
            toast.error(errorMessage);
        }
    };

    // Handle back navigation
    const handleBack = () => {
        router.push('/partner/app-store');
    };

    // Get sync status display info
    const getSyncStatusInfo = () => {
        if (!syncStatusData?.data) return null;

        const syncData = syncStatusData.data;
        const status = syncData.status;
        const progress = syncData.progress || 0;

        console.log('Getting sync status info:', {status, progress, isSyncing});

        switch (status) {
            case 'pending':
                return {
                    icon: <Schedule className="h-5 w-5 text-yellow-500"/>,
                    text: syncData.status_display || 'Pending',
                    color: 'text-yellow-600',
                    showProgress: false
                };
            case 'in_progress':
                return {
                    icon: <Sync className="h-5 w-5 text-blue-500 animate-spin"/>,
                    text: `${syncData.status_display || 'In Progress'} (${progress}%)`,
                    color: 'text-blue-600',
                    showProgress: true,
                    progress: progress
                };
            case 'completed':
                return {
                    icon: <CheckCircle className="h-5 w-5 text-green-500"/>,
                    text: syncData.status_display || 'Completed',
                    color: 'text-green-600',
                    showProgress: false
                };
            case 'failed':
                return {
                    icon: <Error className="h-5 w-5 text-red-500"/>,
                    text: syncData.status_display || 'Failed',
                    color: 'text-red-600',
                    showProgress: false
                };
            default:
                return {
                    icon: <Sync className="h-5 w-5 text-blue-500 animate-spin"/>,
                    text: syncData.status_display || 'Starting...',
                    color: 'text-blue-600',
                    showProgress: false
                };
        }
    };

    // Format address helper - updated for new structure
    const formatAddress = (homeAddress) => {
        if (!homeAddress) return 'Not available';

        // If it's a string, return as is
        if (typeof homeAddress === 'string') {
            return homeAddress;
        }

        // If it's an object, try to format it
        const parts = [];
        if (homeAddress.AddressLine1) parts.push(homeAddress.AddressLine1);
        if (homeAddress.City) parts.push(homeAddress.City);
        if (homeAddress.PostalCode) parts.push(homeAddress.PostalCode);

        return parts.length > 0 ? parts.join(', ') : 'Not available';
    };

    // Format date helper
    const formatDate = (dateString) => {
        if (!dateString) return 'Not available';
        try {
            return new Date(dateString).toLocaleDateString();
        } catch {
            return dateString;
        }
    };

    const syncStatusInfo = getSyncStatusInfo();

    // Debug logs
    console.log('Debug Info:', {
        isSyncing,
        syncStatusData: syncStatusData?.data,
        syncStatusInfo,
        connectionId: connectionData?.connection_id,
        employeesData: employeesData?.data,
        currentQuery: query
    });

    // Loading state
    if (isLoading) {
        return (
            <>
                <Head>
                    <title>App Connection | FinCar</title>
                </Head>
                <Navbar/>
                <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                    <div className="container max-w-4xl mx-auto px-4 py-12">
                        <div className="flex justify-center items-center h-96">
                            <div className="text-center">
                                <div className="relative">
                                    <div
                                        className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-brandBlue-300 mx-auto mb-6"></div>
                                    <div
                                        className="absolute inset-0 rounded-full h-16 w-16 border-4 border-transparent border-t-brandBlue-100 animate-ping mx-auto"></div>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Loading Connection</h3>
                                <p className="text-gray-600">Please wait while we fetch your connection details...</p>
                            </div>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    // Error state
    if (isError) {
        return (
            <>
                <Head>
                    <title>App Connection | FinCar</title>
                </Head>
                <Navbar/>
                <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                    <div className="container max-w-4xl mx-auto px-4 py-12">
                        <div className="flex justify-center items-center h-96">
                            <div className="text-center bg-white rounded-2xl shadow-xl p-8 max-w-md">
                                <div
                                    className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Error className="h-8 w-8 text-red-500"/>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Connection Error</h3>
                                <p className="text-gray-600 mb-6">We couldn't load your connection details. Please try
                                    again.</p>
                                <button
                                    onClick={handleBack}
                                    className="px-6 py-3 bg-brandBlue-300 text-white rounded-xl hover:bg-brandBlue transition-all duration-200 transform hover:scale-105 shadow-lg"
                                >
                                    Go Back to App Store
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </>
        );
    }
    return (
        <>
            <Head>
                <title>App Connection | FinCar</title>
                <meta name="description" content="Manage your app connection settings"/>
            </Head>
            <Navbar/>
            <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
                <div className="container max-w-7xl mx-auto px-4 py-8">
                    <RedirectWrap partner>
                        {/* Header Section */}
                        <div className="mb-8">
                            <button
                                onClick={handleBack}
                                className="flex items-center text-gray-600 hover:text-brandBlue-300 mb-6 transition-all duration-200 group"
                            >
                                <ArrowBack
                                    className="mr-2 h-5 w-5 transform group-hover:-translate-x-1 transition-transform"/>
                                <span className="font-medium">Back to App Store</span>
                            </button>

                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                                    <div className="flex items-center mb-6 lg:mb-0">
                                        {connectionData?.provider?.icon && (
                                            <div
                                                className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 mr-6 shadow-lg ring-4 ring-white">
                                                <img
                                                    src={connectionData.provider.icon}
                                                    alt={`${connectionData.provider.name} logo`}
                                                    className="object-contain w-full h-full bg-white"
                                                />
                                            </div>
                                        )}
                                        <div>
                                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                                                {connectionData?.provider?.name || 'App Connection'}
                                            </h1>
                                            <p className="text-gray-600 text-lg">Manage your connection settings and
                                                data</p>
                                        </div>
                                    </div>

                                    {/* Sync Section */}
                                    <div className="flex flex-col items-start lg:items-end space-y-3">
                                        {syncStatusInfo && (
                                            <div className="flex items-center bg-gray-50 rounded-xl px-4 py-2">
                                                {syncStatusInfo.icon}
                                                <span className={`ml-2 text-sm font-semibold ${syncStatusInfo.color}`}>
                                                {syncStatusInfo.text}
                                            </span>
                                            </div>
                                        )}

                                        {syncStatusInfo?.showProgress && (
                                            <div className="w-40">
                                                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                                    <div
                                                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500 ease-out"
                                                        style={{width: `${syncStatusInfo.progress}%`}}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={handleSync}
                                            disabled={isSyncing || syncMutation.isLoading}
                                            className="flex items-center px-6 py-3 bg-gradient-to-r from-brandBlue-300 to-brandBlue text-white rounded-xl hover:from-brandBlue hover:to-blue-400 transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold"
                                        >
                                            <Sync className={`mr-2 h-5 w-5 ${isSyncing ? 'animate-spin' : ''}`}/>
                                            {isSyncing ? 'Syncing...' : 'Sync Now'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Error Alert */}
                        {syncError && (
                            <div className="mb-8">
                                <div
                                    className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl p-6 shadow-lg">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div
                                                className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center mr-4">
                                                <Warning className="h-6 w-6 text-white"/>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-red-800">Sync Error</h3>
                                                <p className="text-red-700 mt-1">{syncError}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSyncError(null)}
                                            className="text-red-500 hover:text-red-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-200 transition-colors"
                                        >
                                            ×
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Connection Information Section - Minimal */}
                        <section className="mb-6">
                            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                                <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
                                    <div className="flex items-center text-white">
                                        <div
                                            className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                                            <Person className="h-5 w-5"/>
                                        </div>
                                        <h2 className="text-lg font-semibold">Connection Information</h2>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div className="space-y-1">
                                            <label
                                                className="text-xs font-medium text-gray-500 uppercase tracking-wide">Name</label>
                                            <p className="text-sm font-medium text-gray-800 truncate">
                                                {connectionData?.oauth_user?.full_name || 'Not available'}
                                            </p>
                                        </div>

                                        <div className="space-y-1">
                                            <label
                                                className="text-xs font-medium text-gray-500 uppercase tracking-wide">Email</label>
                                            <p className="text-sm font-medium text-gray-800 truncate">
                                                {connectionData?.oauth_user?.email || 'Not available'}
                                            </p>
                                        </div>

                                        <div className="space-y-1">
                                            <label
                                                className="text-xs font-medium text-gray-500 uppercase tracking-wide">User
                                                ID</label>
                                            <p className="text-xs font-mono text-gray-600 truncate">
                                                {connectionData?.oauth_user?.oauth_user_id || 'Not available'}
                                            </p>
                                        </div>

                                        <div className="space-y-1">
                                            <label
                                                className="text-xs font-medium text-gray-500 uppercase tracking-wide">Provider</label>
                                            <p className="text-sm font-medium text-gray-800">
                                                {connectionData?.provider?.name || 'Unknown'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Employees Section */}
                        <section className="mb-8">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
                                    <div className="flex items-center justify-between text-white">
                                        <div className="flex items-center">
                                            <div
                                                className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                                <People className="h-7 w-7"/>
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-bold">Employees</h2>
                                                <p className="text-green-100">Manage your team members and their
                                                    information</p>
                                            </div>
                                        </div>
                                        {!employeesLoading && !employeesError && employeesData?.success && employeesData?.meta && (
                                            <div className="text-right">
                                                <div className="text-sm text-green-100">Last sync</div>
                                                <div className="text-white font-semibold">
                                                    {employeesData.meta.last_sync
                                                        ? new Date(employeesData.meta.last_sync).toLocaleDateString()
                                                        : 'Never'
                                                    }
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="p-8">
                                    {/* Loading State */}
                                    {employeesLoading && (
                                        <div className="flex justify-center items-center py-16">
                                            <div className="text-center">
                                                <div className="relative mb-6">
                                                    <div
                                                        className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-green-500 mx-auto"></div>
                                                    <div
                                                        className="absolute inset-0 rounded-full h-12 w-12 border-4 border-transparent border-t-green-200 animate-ping mx-auto"></div>
                                                </div>
                                                <h3 className="text-lg font-semibold text-gray-800 mb-2">Loading
                                                    Employees</h3>
                                                <p className="text-gray-600">Fetching your team data...</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Error State */}
                                    {employeesError && (
                                        <div
                                            className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl p-6">
                                            <div className="flex items-center">
                                                <div
                                                    className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center mr-4">
                                                    <Error className="h-6 w-6 text-white"/>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-red-800">Failed to Load
                                                        Employees</h3>
                                                    <p className="text-red-700 mt-1">
                                                        {employeesErrorData?.response?.data?.message ||
                                                            employeesErrorData?.message ||
                                                            'Unable to fetch employee data. Please try again later.'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Employees Table */}
                                    {!employeesLoading && !employeesError && employeesData?.success && (
                                        <div className="overflow-hidden">
                                            {employeesData.data && employeesData.data.length > 0 ? (
                                                <>
                                                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                                                        <table className="min-w-full divide-y divide-gray-200">
                                                            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                                                            <tr>
                                                                {[
                                                                    'First Name',
                                                                    'Last Name',
                                                                    'Novated Lease',
                                                                    'Date of Birth',
                                                                    'Home Address',
                                                                    'Start Date',
                                                                    'Title',
                                                                    'Middle Name',
                                                                    'Email',
                                                                    'Gender',
                                                                    'Phone',
                                                                    'Mobile',
                                                                    'Termination Date',
                                                                    'Employment Type'
                                                                ].map((header) => (
                                                                    <th key={header} className="px-4 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider whitespace-nowrap">
                                                                        {header}
                                                                    </th>
                                                                ))}
                                                            </tr>
                                                            </thead>
                                                            <tbody className="bg-white divide-y divide-gray-200">
                                                            {employeesData.data.map((employee, index) => (
                                                                <tr key={employee.id || index} className="hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 transition-all duration-200">
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.first_name || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.last_name || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.is_subscriber ? (
                                                                            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                                                                Active
                                                                            </span>
                                                                        ) : (
                                                                            <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                                                                Inactive
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.birth_date ? formatDate(employee.birth_date) : (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 text-sm text-gray-800 max-w-xs">
                                                                        {employee.home_address ? formatAddress(employee.home_address) : (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.hired_date ? formatDate(employee.hired_date) : (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.title || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.middle_name || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.email || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.gender || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.primary_phone || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.mobile_phone || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.released_date ? formatDate(employee.released_date) : (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-800">
                                                                        {employee.employment_type || (
                                                                            <span className="text-gray-400 italic">-</span>
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                            </tbody>
                                                        </table>
                                                    </div>

                                                    {/* Enhanced Pagination */}
                                                    {employeesData.pagination && employeesData.pagination.last_page > 1 && (
                                                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between bg-gray-50 rounded-xl p-6 gap-4">
                                                            <div className="text-sm text-gray-600">
                                                                Showing <span className="font-semibold">{employeesData.pagination.from}</span> to{' '}
                                                                <span className="font-semibold">{employeesData.pagination.to}</span> of{' '}
                                                                <span className="font-semibold">{employeesData.pagination.total}</span> employees
                                                            </div>

                                                            <div className="flex items-center space-x-2">
                                                                {/* Previous Button */}
                                                                <button
                                                                    onClick={handlePreviousPage}
                                                                    disabled={employeesData.pagination.current_page === 1}
                                                                    className="flex items-center px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                                >
                                                                    <ChevronLeft className="h-4 w-4 mr-1" />
                                                                    Previous
                                                                </button>

                                                                {/* Page Numbers */}
                                                                <div className="flex space-x-1">
                                                                    {/* First page if not visible */}
                                                                    {generatePageNumbers()[0] > 1 && (
                                                                        <>
                                                                            <button
                                                                                onClick={() => handlePageChange(1)}
                                                                                className="px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-white transition-colors"
                                                                            >
                                                                                1
                                                                            </button>
                                                                            {generatePageNumbers()[0] > 2 && (
                                                                                <span className="px-2 py-2 text-sm text-gray-500">...</span>
                                                                            )}
                                                                        </>
                                                                    )}

                                                                    {/* Page number buttons */}
                                                                    {generatePageNumbers().map((pageNum) => (
                                                                        <button
                                                                            key={pageNum}
                                                                            onClick={() => handlePageChange(pageNum)}
                                                                            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                                                                pageNum === employeesData.pagination.current_page
                                                                                    ? 'bg-blue-500 text-white shadow-md'
                                                                                    : 'border border-gray-300 hover:bg-white'
                                                                            }`}
                                                                        >
                                                                            {pageNum}
                                                                        </button>
                                                                    ))}

                                                                    {/* Last page if not visible */}
                                                                    {generatePageNumbers()[generatePageNumbers().length - 1] < employeesData.pagination.last_page && (
                                                                        <>
                                                                            {generatePageNumbers()[generatePageNumbers().length - 1] < employeesData.pagination.last_page - 1 && (
                                                                                <span className="px-2 py-2 text-sm text-gray-500">...</span>
                                                                            )}
                                                                            <button
                                                                                onClick={() => handlePageChange(employeesData.pagination.last_page)}
                                                                                className="px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-white transition-colors"
                                                                            >
                                                                                {employeesData.pagination.last_page}
                                                                            </button>
                                                                        </>
                                                                    )}
                                                                </div>

                                                                {/* Next Button */}
                                                                <button
                                                                    onClick={handleNextPage}
                                                                    disabled={employeesData.pagination.current_page === employeesData.pagination.last_page}
                                                                    className="flex items-center px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                                >
                                                                    Next
                                                                    <ChevronRight className="h-4 w-4 ml-1" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )}
                                                </>
                                            ) : (
                                                <div className="text-center py-16">
                                                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                                        <People className="h-10 w-10 text-gray-400" />
                                                    </div>
                                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">No employees found</h3>
                                                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                                        No employee data is currently available from your connected App organization.
                                                        Try syncing your data to fetch the latest information.
                                                    </p>
                                                    <button
                                                        onClick={handleSync}
                                                        className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors font-semibold"
                                                    >
                                                        Sync Data Now
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Summary Footer */}
                                    {!employeesLoading && !employeesError && employeesData?.success && employeesData?.pagination && (
                                        <div className="mt-8 pt-6 border-t border-gray-200">
                                            <div className="flex items-center justify-between">
                                                <div className="text-gray-600">
                                                    <span
                                                        className="text-2xl font-bold text-gray-800">{employeesData.pagination.total}</span>
                                                    <span className="ml-2">total employees</span>
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Last updated: {employeesData.meta?.last_sync
                                                    ? new Date(employeesData.meta.last_sync).toLocaleString()
                                                    : 'Never'
                                                }
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </section>
                    </RedirectWrap>
                </div>
            </main>
        </>
    );
}

export default AppConnectionPage;
