import { useQuery } from "react-query";
import { back_url } from "../enviroments";

function useSimilarModels(model) {
  const fetchData = async ({queryKey}) => {
    const response = await fetch(`${back_url}/seo/models/similar/${queryKey[1]}`);
    if (!response.ok) throw new Error("Newtwork response was not ok");
    const data = await response.json();
    return data;
  };
  return useQuery(["slimilar-models",model], fetchData, {
    staleTime: Infinity,
    enabled: !!model,
  });
}

export default useSimilarModels;
