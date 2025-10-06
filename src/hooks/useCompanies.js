import { useMutation, useQuery } from "react-query";
import { back_url } from "../enviroments";
import useFetchFromBackend from "./useFetchFromBackend";

function useCompanies(action = "", id = null) {
 
  const editUrl = `${back_url}/admin/edit-company/${id}`;
  const addUrl = `${back_url}/admin/add-company`;
  const deleteUrl = `${back_url}/admin/delete-company/${id}`;

  

  const sendFile = async (sendData) => {
    const token = "Bearer " + localStorage.getItem("admin_token");

    const response = await fetch(editUrl, {
      method: "POST",
      headers: {
        // "Content-type": "application/json",
        accept: "application/json",
        Authorization: token,
      },
      body: sendData,
    });

    if (!response.ok) throw new Error("Network response was not ok");

    return response.json();
  };

  const addCompany = async (sendData) => {
    const token = "Bearer " + localStorage.getItem("admin_token");

    const response = await fetch(addUrl, {
      method: "POST",
      headers: {
        // "Content-type": "application/json",
        accept: "application/json",
        Authorization: token,
      },
      body: sendData,
    });

    // if (!response.ok) throw new Error("Network response was not ok");

    return response.json();
  };

  const deleteCompany = async () => {
    const token = "Bearer " + localStorage.getItem("admin_token");

    const response = await fetch(deleteUrl, {
      method: "POST",
      headers: {
        Authorization: token,
      },
    });

    if (!response.ok) throw new Error("Network response was not ok");

    return response.json();
  };

  if (action) {
    switch (action) {
      case "edit":
        return useMutation((sendData) => sendFile(sendData));

      case "add":
        return useMutation((sendData) => addCompany(sendData));
      case "remove":
        return useMutation(deleteCompany);
    }
  }

  
}

export default useCompanies;
