import apiBaseUrl from "../apiBaseUrl";


const useFetchData = async (url) => {
    const response = await fetch(`${apiBaseUrl}${url}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  };

  export default useFetchData;