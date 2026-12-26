import { useQuery } from "@tanstack/react-query"
import api from "../lib/api"

export const useToken = ()=>{
    const {data, isSuccess, isLoading, isError} = useQuery({
        queryKey: async ()=>{
            const response = await api.get("/chat/token");
            return response.data;
        }
    })
    return {data, isSuccess, isLoading, isError};
}