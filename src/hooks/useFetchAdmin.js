async function useFetchAdmin(url, method, body) {

    const token = localStorage.getItem("admin_token");

    const options = {
      method,
      headers: {
        "Content-type": "application/json",
        accept: "application/json",
        authorization: "Bearer " + token,
      },
    };

    if (body) options.body = JSON.stringify(body);
  
    const response = await fetch(url, options);
  
    if (!response.ok) throw new Error("Network response was not ok");
  
    return response.json();
  }
  
  export default useFetchAdmin;
  