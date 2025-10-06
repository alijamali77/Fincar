import { useQuery } from "react-query";
import { back_url } from "../enviroments";

function useOtherModel(make) {

  const fetchData = async ({queryKey}) => {
    const response = await fetch(
      `${back_url}/seo/models/others/${queryKey[1]}`
    );

    if (!response.ok) throw new Error("The network response was not ok");

    const data = await response.json();

    return data;
  };
  return useQuery(["other-model",make], fetchData, {
    staleTime: Infinity,
    enabled: !!make,
  });
}

export default useOtherModel;
