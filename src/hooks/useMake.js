const { default: useFetchData } = require("./useFetchData");
import { useQuery } from "react-query";

const useMakes = (FBT,Co2) => {
  return useQuery(["makes",FBT,Co2], () => useFetchData(`makes?ev=${FBT}&&co2=${Co2}`), {
    staleTime: Infinity,
  });
};

export default useMakes;
