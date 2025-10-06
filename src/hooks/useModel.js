const { default: useFetchData } = require("./useFetchData");
import { useQuery } from "react-query";

const useModels = (id,is_new = true,FBT,Co2) => {
  return useQuery(["models", id,is_new,FBT,Co2], () => useFetchData(is_new ?  `${id}/models?ev=${FBT}&&co2=${Co2}` : `used/${id}/models?ev=${FBT}&&co2=${Co2}`), {
    enabled: !!id ,
    staleTime: Infinity,
  });
};

export default useModels;
