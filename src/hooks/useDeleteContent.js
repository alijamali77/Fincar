import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useMutation, useQueryClient } from "react-query";

export default function useDeleteContent() {
  const deleteContent = async (contentId) => {
    const token = localStorage.getItem("admin_token");
    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      authorization: token ? `Bearer ${token}` : "",
    };

    const response = await axios.delete(`${back_url}/admin/content/${contentId}/delete`, {
      headers,
    });

    return response.data;
  };

  return useMutation(deleteContent);
}