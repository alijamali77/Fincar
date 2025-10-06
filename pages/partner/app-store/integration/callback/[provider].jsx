import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { back_url } from "@/src/enviroments";
import toast from "react-hot-toast";
import Head from "next/head";

// Loading component to show while processing
const LoadingState = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brandBlue-300 mx-auto mb-4"></div>
            <h2 className="text-xl font-medium text-gray-700 mb-2">Processing Integration</h2>
            <p className="text-gray-500">Please wait while we complete your app integration...</p>
        </div>
    </div>
);

// Error component to show if something goes wrong
const ErrorState = ({ error, retry, canRetry }) => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="text-center max-w-md px-4">
            <div className="bg-red-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </div>
            <h2 className="text-xl font-medium text-gray-700 mb-2">Integration Failed</h2>
            {/*<p className="text-gray-500 mb-4">{error || "There was an error processing your integration. Please try again."}</p>*/}

            {(
                <button
                    onClick={() => window.location.href = "/partner/app-store"}
                    className="px-4 py-2 bg-brandBlue-300 text-white rounded-md hover:bg-brandBlue transition-colors"
                >
                    Return to App Store
                </button>
            )}
        </div>
    </div>
);

export default function IntegrationCallbackPage() {
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(true);
    const [error, setError] = useState(null);
    const { provider, ...queryParams } = router.query;
    const [token, setToken] = useState(null);
    const [retryCount, setRetryCount] = useState(0);
    const maxRetries = 1; // Set maximum retry attempts to 1

    // Use refs to track if request has been sent and if component is mounted
    const requestSentRef = useRef(false);
    const isMountedRef = useRef(true);

    useEffect(() => {
        // Set mounted flag
        isMountedRef.current = true;

        // Cleanup function to set mounted flag to false when component unmounts
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setToken(localStorage.getItem("partner_token"));
        }
    }, []);

    // Process the callback once we have the query params and provider
    useEffect(() => {
        // Only proceed if we have the provider and router is ready
        if (!router.isReady || !provider || !token) return;

        // Reset the request sent flag when retryCount changes
        if (retryCount > 0) {
            requestSentRef.current = false;
        }

        // If request has already been sent, don't send it again
        if (requestSentRef.current) return;

        const processCallback = async () => {
            // Mark that request has been sent
            requestSentRef.current = true;

            try {
                setIsProcessing(true);
                setError(null);

                const headers = {
                    "content-type": "application/json",
                    accept: "application/json",
                    authorization: token ? `Bearer ${token}` : "",
                };

                // Send all query parameters to the callback endpoint
                const response = await axios.get(
                    `${back_url}/marketplace/callback/${provider}`,
                    {
                        params: queryParams, // Send query parameters in the URL
                        headers: headers
                    }
                );

                // Only update state if component is still mounted
                if (!isMountedRef.current) return;

                if (response.data && response.data.success) {
                    // If successful, redirect to app store with success message
                    router.push("/partner/app-store");

                    // Show success toast (will appear after redirect)
                    toast.success(response.data.message || "App connected successfully!");
                } else {
                    setError(response.data?.message || "Failed to complete integration");
                    setIsProcessing(false);
                }
            } catch (error) {
                console.error("Integration callback error:", error);

                // Only update state if component is still mounted
                if (!isMountedRef.current) return;

                // Handle specific error message
                const errorMessage = error.response?.data?.message || "An error occurred during integration";
                setError(errorMessage);
                setIsProcessing(false);
            }
        };

        processCallback();
    }, [router.isReady, provider, queryParams, token, router, retryCount]);

    // Handle retry
    const handleRetry = () => {
        if (retryCount < maxRetries) {
            setRetryCount(prevCount => prevCount + 1);
            setIsProcessing(true);
            setError(null);
        }
    };

    // Show loading state while processing
    if (isProcessing) {
        return (
            <>
                <Head>
                    <title>Processing Integration | FinCar</title>
                </Head>
                <LoadingState />
            </>
        );
    }

    // Show error state if there was an error
    if (error) {
        const canRetry = retryCount < maxRetries && error !== "Invalid or expired state parameter";

        return (
            <>
                <Head>
                    <title>Integration Failed | FinCar</title>
                </Head>
                <ErrorState
                    error={error}
                    retry={handleRetry}
                    canRetry={canRetry}
                />
            </>
        );
    }

    // This should not be reached normally, but just in case
    return (
        <>
            <Head>
                <title>Integration | FinCar</title>
            </Head>
            <LoadingState />
        </>
    );
}
