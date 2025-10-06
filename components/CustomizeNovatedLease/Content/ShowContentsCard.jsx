import React from "react";
import { Card, Typography, Spinner } from "@material-tailwind/react";
import useGetContents from "@/src/hooks/useGetContents";
export default function ContentDisplay({ make, model }) {
    const { data: contents, isLoading, error } = useGetContents({ make, model });

    if (!make || isLoading) {
        return (
            <div className="w-full container mx-auto p-4">
                <Card className="p-6 shadow-lg flex justify-center items-center" style={{ minHeight: "300px" }}>
                    <Spinner className="h-12 w-12" />
                    <Typography className="mt-4">Loading content...</Typography>
                </Card>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full container mx-auto p-4">
                <Card className="p-6 shadow-lg">
                    <Typography variant="h5" className="text-center text-red-500">
                        Error loading contents
                    </Typography>
                    <Typography className="text-center mt-2">
                        {error.message || "Please try again later."}
                    </Typography>
                </Card>
            </div>
        );
    }

    if (!contents?.data || contents?.data?.length === 0) {
        return (
            <div className="w-full container mx-auto p-4">
                <Card className="p-6 shadow-lg">
                    <Typography variant="h5" className="text-center">
                        No Content Available
                    </Typography>
                    <Typography className="text-center mt-2">
                        There are no content for {make} {model ? `${model}` : ""} yet.
                    </Typography>
                </Card>
            </div>
        );
    }

    // Just display the first content item
    const content = contents.data[0];

    return (
        <div className="w-full container mx-auto p-4">
            <Card className="p-6 shadow-lg">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* image */}
                        <div className="w-full md:w-1/2">
                        {content.img_path ? (
                                <div className="aspect-video rounded-lg overflow-hidden">
                                    <img
                                    src={content.img_path}
                                    alt={content.img_alt?.split('.').slice(0, -1).join('.') || "No image"}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            ) : (
                                <div className="aspect-video rounded-lg bg-gray-100 flex items-center justify-center">
                                    <Typography className="text-gray-500">No image available</Typography>
                                </div>
                            )}
                        </div>

                        {/* text */}
                        <div className="w-full md:w-1/2">
                            <div className="bg-gray-50 p-4 rounded-lg h-full">
                                <Typography variant="paragraph" className="whitespace-pre-wrap">
                                {content.text || "No text content available"}
                                </Typography>
                            </div>
                        </div>
                    </div>
            </Card>
        </div>
    );
}
