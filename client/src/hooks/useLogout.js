import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../lib/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate, data, isSuccess, isError } = useMutation({
    mutationFn: async () => {
      const response = await api.post("/auth/logout");
      return response.data;
    },

    onSuccess: (res) => {
      queryClient.setQueryData(["authUser"], null);
      toast.success(res.message || "You have been logged out");
      navigate("/login");
    },

    onError: (err) => {
      //   console.log("Response:", err.response?.data);
      //   console.log("Error:", err.message);
      toast.error(err.response?.data?.message || "Something went wrong");
    },
  });
  return { mutate };
};

export default useLogout;
