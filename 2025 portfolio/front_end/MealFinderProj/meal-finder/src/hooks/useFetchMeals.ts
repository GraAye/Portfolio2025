import axios from "axios";
import { useState, useEffect } from "react";

export default function useFetchMeals<T>(url: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    const { signal } = controller;
    setLoading(true);

    axios
      .get<{ meals: T[] }>(url, { signal })
      .then(({ data }) => {
        !ignore && setData(data.meals);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        !ignore && setLoading(false);
      });
    console.log("Data fetched:", data);

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [url]);

  return { loading, data, setData, setLoading };
}
