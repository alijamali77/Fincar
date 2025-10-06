import Head from "next/head";
import React, { useState, useEffect } from "react";
import { LinkOff, Link, Store, Check, Settings } from "@mui/icons-material";
import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQueryClient } from "react-query";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Navbar from "@/components/Partner/Navbar/Navbar";
import useMarketplaceApps from "@/src/hooks/partner/useMarketPlace";
import toast from "react-hot-toast";
import { useRouter } from "next/router";

function AppStorePage() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { connectedApps, availableApps, isLoading, isError, refetch } = useMarketplaceApps();
    const [token, setToken] = useState(null);
    const [isConnectingAppId, setIsConnectingAppId] = useState(null);
    const [isDisconnectingAppId, setIsDisconnectingAppId] = useState(null);


    // Get token after component mounts (client-side only)
    useEffect(() => {
        if (typeof window !== 'undefined') {
            setToken(localStorage.getItem("partner_token"));
        }
    }, []);

    // Function to handle app connection - now initiates the authorization flow
    const handleConnect = async (app) => {
        try {
            setIsConnectingAppId(app.id);

            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            // Send request to the authorize endpoint using the app's slug
            const response = await axios.post(
                `${back_url}/partner/marketplace/authorize/${app.slug}`,
                {}, // Empty body as we're just requesting the auth URL
                { headers }
            );

            // Check if we received a successful response with an authorization URL
            if (response.data && response.data.success && response.data.data && response.data.data.authorization_url) {
                // Redirect the user to the authorization URL
                window.location.href = response.data.data.authorization_url;
            } else {
                console.error("Invalid authorization response", response.data);
                setIsConnectingAppId(null);
                toast.error("Failed to connect app");
            }
        } catch (error) {
            console.error("Failed to initiate app authorization:", error);
            setIsConnectingAppId(null);
            toast.error("Failed to connect app");
        }
    };

    // Updated function to handle app disconnection using DELETE request
    const handleDisconnect = async (app) => {
        try {
            setIsDisconnectingAppId(app.id);

            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            // Send DELETE request to the connected-apps endpoint with the connection ID
            const response = await axios.delete(
                `${back_url}/partner/marketplace/connected-apps/${app.connection_id}`,
                { headers }
            );

            // Check if disconnection was successful
            if (response.data && response.data.success) {
                await refetch();
                toast.success(response.data.message || "App disconnected successfully");
            } else {
                console.error("Failed to disconnect app:", response.data);
                toast.error(response.data.message || "Failed to disconnect app");
            }

            setIsDisconnectingAppId(null);
        } catch (error) {
            console.error("Failed to disconnect app:", error);
            toast.error("Failed to disconnect app");
            setIsDisconnectingAppId(null);
        }
    };

    // Function to handle manage button click
    const handleManage = (app) => {
        router.push(`/partner/app-store/${app.connection_id}`);
    };

    // App Card Component
    const AppCard = ({ app, isConnected }) => (
        <div className="bg-white rounded-lg shadow p-6 transition-all hover:shadow-md flex flex-col h-full">
            <div className="flex items-start mb-4">
                {/* App Logo */}
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 mr-4 border border-gray-100">
                    <div className="relative w-full h-full">
                        <img
                            src={app.icon}
                            alt={`${app.name} logo`}
                            className="object-contain w-full h-full"
                        />
                    </div>
                </div>
                <div>
                    <h3 className="font-medium text-gray-800">{app.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{app.description}</p>
                </div>
            </div>

            <div className="mt-auto pt-4 space-y-3">
                {isConnected ? (
                    <>
                        {/* Manage Button */}
                        <button
                            onClick={() => handleManage(app)}
                            className="w-full flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                        >
                            <Settings className="mr-2 h-5 w-5" />
                            Manage
                        </button>

                        {/* Disconnect Button */}
                        <button
                            onClick={() => handleDisconnect(app)}
                            className="w-full flex items-center justify-center px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                            disabled={isDisconnectingAppId === app.id}
                        >
                            <LinkOff className="mr-2 h-5 w-5" />
                            {isDisconnectingAppId === app.id ? 'Disconnecting...' : 'Disconnect'}
                        </button>
                    </>
                ) : (
                    <button
                        onClick={() => handleConnect(app)}
                        className="w-full flex items-center justify-center px-4 py-2 bg-brandBlue-300 text-white rounded-md hover:bg-brandBlue transition-colors"
                        disabled={isConnectingAppId === app.id}
                    >
                        <Link className="mr-2 h-5 w-5" />
                        {isConnectingAppId === app.id ? 'Connecting...' : 'Connect'}
                    </button>
                )}
            </div>
        </div>
    );

    // Empty state component
    const EmptyState = ({ type }) => (
        <div className="col-span-full bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                {type === 'marketplace' ? (
                    <Store className="h-8 w-8 text-gray-400" />
                ) : (
                    <Check className="h-8 w-8 text-gray-400" />
                )}
            </div>
            <h3 className="text-gray-700 font-medium mb-2">
                {type === 'marketplace'
                    ? 'No more apps available in marketplace'
                    : 'No connected apps yet'}
            </h3>
            <p className="text-gray-500">
                {type === 'marketplace'
                    ? 'You have connected all available applications'
                    : 'Connect apps from the marketplace to see them here'}
            </p>
        </div>
    );

    // Loading state
    if (isLoading) {
        return (
            <>
                <Head>
                    <title>App Store | FinCar</title>
                </Head>
                <Navbar />
                <main className="min-h-screen bg-gray-50 flex flex-col items-center py-40px lg:py-60px">
                    <div className="container max-w-7xl px-4">
                        <div className="flex justify-center items-center h-64">
                            <p>Loading apps...</p>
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
                    <title>App Store | FinCar</title>
                </Head>
                <Navbar />
                <main className="min-h-screen bg-gray-50 flex flex-col items-center py-40px lg:py-60px">
                    <div className="container max-w-7xl px-4">
                        <div className="flex justify-center items-center h-64">
                            <p className="text-red-500">Failed to load apps. Please try again later.</p>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Head>
                <title>App Store | FinCar</title>
                <meta name="description" content="Connect your favorite apps with FinCar" />
            </Head>
            <Navbar />
            <main className="min-h-screen bg-gray-50 flex flex-col items-center py-40px lg:py-60px">
                <div className="container max-w-7xl px-4">
                    <RedirectWrap partner>
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-800">App Store</h1>
                            <p className="text-gray-600">Connect your favorite apps to enhance your experience</p>
                        </div>

                        {/* Marketplace Section */}
                        <section className="mb-12">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Marketplace</h2>
                                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded">
                  {availableApps.length} Available
                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {availableApps.length > 0 ? (
                                    availableApps.map(app => (
                                        <AppCard key={app.id} app={app} isConnected={false} />
                                    ))
                                ) : (
                                    <EmptyState type="marketplace" />
                                )}
                            </div>
                        </section>

                        {/* Connected Apps Section */}
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Connected Apps</h2>
                                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded">
                  {connectedApps.length} Connected
                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {connectedApps.length > 0 ? (
                                    connectedApps.map(app => (
                                        <AppCard key={app.id} app={app} isConnected={true} />
                                    ))
                                ) : (
                                    <EmptyState type="connected" />
                                )}
                            </div>
                        </section>
                    </RedirectWrap>
                </div>
            </main>
        </>
    );
}

export default AppStorePage;
