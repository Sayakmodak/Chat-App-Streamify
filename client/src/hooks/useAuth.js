import api from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const useAuth = () => {
  const { data, isLoading, isSuccess } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const response = await api.get("/auth/me");
      return response.data;
    },
  });

  return { data, isLoading, isSuccess };
};

export default useAuth;
