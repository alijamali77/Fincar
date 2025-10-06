import { useMutation } from "react-query";
import useFetchFromBackend from "./useFetchFromBackend";
import { back_url } from "../enviroments";

function useLogin() {

    const url = `${back_url}/login`

    return   useMutation((sendData) => useFetchFromBackend(url, "POST", sendData));
}

export default useLogin;