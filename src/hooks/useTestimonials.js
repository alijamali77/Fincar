import { useQuery } from "react-query";

function useTestimonials() {
  const fetchData = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/testimonial`
    );

    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();

    return data;
  };
  return useQuery("testimonials", fetchData);
}

export default useTestimonials;
