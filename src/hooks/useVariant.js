const { default: useFetchData } = require("./useFetchData");
import { useQuery } from "react-query";

const useVariants = (id,FBT,Co2) => {
  return useQuery(
    ["variants", id,FBT,Co2],
    () => useFetchData(`${id}/variants?ev=${FBT}&&co2=${Co2}`),
    {
      enabled: !!id,
      staleTime:Infinity
    }
  );
};

export default useVariants;
