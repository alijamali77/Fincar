async function useFetchFromBackend(url, method, body) {
  const options = {
    method,
    headers: {
      "Content-type": "application/json",
      accept: "application/json",
    },
  };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(url, options);

  if (!response.ok) {
    const errorData = await response.json();
    const error = new Error(errorData);
    error.data = errorData.data;
    throw error;
  }
  return response.json();
}

export default useFetchFromBackend;
