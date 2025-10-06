import { useMutation } from "react-query";
import useFetchFromBackend from "./useFetchFromBackend";
import { back_url } from "../enviroments";

function useRegister() {

    const url = `${back_url}/register`

    return  useMutation((sendData) => useFetchFromBackend(url, "POST", sendData));
}

export default useRegister;