import api from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const useAuth = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const response = await api.get("/auth/me");
      return response.data;
    },
  });

  return { data, isLoading };
};

export default useAuth;
