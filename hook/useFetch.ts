import { CategoryData, JobData } from "@/lib/types";
import axios from "axios";
import { useEffect, useState } from "react";

export const useFetch = (url: string, category: string, search: string, limit: number) => {
    const [data, setData] = useState<JobData[] | CategoryData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const options = {
        method: "GET",
        url: url,
        headers: {
            "Content-Type": "application/json",
        },
        params: { limit: limit > 0 ? limit : undefined } as Record<string, any>,
    };

    // Add category parameter if provided
    if (category) {
        options.params.category = category;
    }

    // Add search parameter if provided
    if (search) {
        options.params.search = search;
    }

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.request(options);
            if (response.data && response.data.jobs) {
                setData(response.data.jobs);
            } else {
                setData([]);
            }
            setError(null);
            setLoading(false);
        } catch (error: any) {
            setError(error.response?.data?.message || error.message || "An error occurred");
            setData([]);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url, category, search, limit]);

    return { data, loading, error };
};
