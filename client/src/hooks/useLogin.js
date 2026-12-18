import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/api";
import toast from "react-hot-toast";

const useLogin = () => {
  const queryClient = useQueryClient();
  const {
    data: loginMutationData,
    mutate,
    isSuccess,
    isPending,
    isError,
  } = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post("/auth/login", userData);
      return response.data;
    },

    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      // console.log(response);
      toast.success(response?.message || "Successfully logged in");
      // navigate("/");
    },

    onError: (err) => {
      toast.error(err.response?.data?.message || "Something went wrong");
    },
  });

  return { mutate, isPending, loginMutationData };
};

export default useLogin;
