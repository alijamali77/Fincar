import Head from "next/head";
import React from "react";
import { CalculateRounded, Check, List, People } from "@mui/icons-material";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Navbar from "@/components/Partner/Navbar/Navbar";
import usePartnerStats from "@/src/hooks/partner/usePartnerStats";

function PartnerDashboard() {
    const { data, isLoading } = usePartnerStats();

    // Use real data if available, otherwise fallback to sample data
    const stats = data?.data || {
        number_of_visits: 0,
        number_of_calculator_submissions: 0,
        number_of_leads: 0,
        settled_leads_count:0
    };

    // Skeleton component for loading states
    const StatCardSkeleton = () => (
        <div className="bg-white rounded-lg shadow p-6 animate-pulse">
            <div className="flex items-center justify-between mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="p-2 bg-gray-200 rounded-full h-10 w-10"></div>
            </div>
            <div className="h-8 bg-gray-200 rounded w-1/4 mt-2"></div>
        </div>
    );

    // Skeleton for lead status breakdown
    const LeadStatusSkeleton = () => (
        <div className="mt-8 bg-white rounded-lg shadow p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-gray-50 p-4 rounded-lg">
                        <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                        <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <>
            <Head>
                <title>Dashboard | FinCar</title>
                <meta name="description" content="FinCar" />
            </Head>
            <Navbar />
            <main className="min-h-screen bg-gray-50 flex flex-col items-center py-40px lg:py-60px">
                <div className="container max-w-7xl px-4">
                    <RedirectWrap partner>
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                            <p className="text-gray-600">Overview of your key metrics</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {isLoading ? (
                                // Show skeletons when loading
                                <>
                                    <StatCardSkeleton />
                                    <StatCardSkeleton />
                                    <StatCardSkeleton />
                                    <StatCardSkeleton />
                                </>
                            ) : (
                                // Show actual data when loaded
                                <>
                                    {/* Number of Visits */}
                                    <div className="bg-white rounded-lg shadow p-6 transition-all hover:shadow-md">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-gray-600 font-medium">Visits</h2>
                                            <div className="p-2 bg-blue-50 rounded-full">
                                                <People className="h-6 w-6 text-blue-500" />
                                            </div>
                                        </div>
                                        <div className="flex items-baseline">
                                            <span className="text-3xl font-bold text-gray-800">{stats.number_of_visits}</span>
                                        </div>
                                    </div>

                                    {/* Number of Calculator Submissions */}
                                    <div className="bg-white rounded-lg shadow p-6 transition-all hover:shadow-md">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-gray-600 font-medium">Calculator Submissions</h2>
                                            <div className="p-2 bg-green-50 rounded-full">
                                                <CalculateRounded className="h-6 w-6 text-green-500" />
                                            </div>
                                        </div>
                                        <div className="flex items-baseline">
                                            <span className="text-3xl font-bold text-gray-800">{stats.number_of_calculator_submissions}</span>
                                        </div>
                                    </div>

                                    {/* Number of Leads */}
                                    <div className="bg-white rounded-lg shadow p-6 transition-all hover:shadow-md">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-gray-600 font-medium">Total Leads</h2>
                                            <div className="p-2 bg-purple-50 rounded-full">
                                                <Check className="h-6 w-6 text-purple-500" />
                                            </div>
                                        </div>
                                        <div className="flex items-baseline">
                                            <span className="text-3xl font-bold text-gray-800">{stats.number_of_leads}</span>
                                        </div>
                                    </div>

                                    {/* Status of Leads */}
                                    <div className="bg-white rounded-lg shadow p-6 transition-all hover:shadow-md">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-gray-600 font-medium">Settled Leads</h2>
                                            <div className="p-2 bg-amber-50 rounded-full">
                                                <List className="h-6 w-6 text-amber-500" />
                                            </div>
                                        </div>
                                        <div className="flex items-baseline">
                                            <span className="text-3xl font-bold text-gray-800">{stats.settled_leads_count}</span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Error state */}
                        {!isLoading && !data && (
                            <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                                <h3 className="text-red-600 font-medium mb-2">Unable to load dashboard data</h3>
                                <p className="text-red-500">Please try refreshing the page or contact support if the issue persists.</p>
                            </div>
                        )}

                        {/* No data state */}
                        {!isLoading && data && stats.leads === 0 && (
                            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                                <h3 className="text-blue-600 font-medium mb-2">No lead data available yet</h3>
                                <p className="text-blue-500">As you start generating leads, your statistics will appear here.</p>
                            </div>
                        )}
                    </RedirectWrap>
                </div>
            </main>
        </>
    );
}

export default PartnerDashboard;