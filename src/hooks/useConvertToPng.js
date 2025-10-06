import { useQuery } from "react-query";
import { base_path } from "../enviroments";

function useConvertToPng(imageUrl) {
  const fetchData = async () => {
    const response = await fetch(`${base_path}/api/convertToPng?imageUrl=${imageUrl}`);

    if (!response.ok) throw new Error("Network response was not ok");

    const blob = await response.blob();

    const urlBlob = await URL.createObjectURL(blob);

    return urlBlob;
  };
  return useQuery(["convert-to-png", imageUrl], fetchData, {
    staleTime: Infinity,
    enabled: !!imageUrl,
  });
}

export default useConvertToPng;
