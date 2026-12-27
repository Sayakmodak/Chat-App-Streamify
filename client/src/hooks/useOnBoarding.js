import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../lib/api";

export const useOnBoarding = () => {
    const queryClient = useQueryClient();

  const {
    data: mutationData,
    mutate,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post("/auth/onboarding", userData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success(mutationData?.message || "Onboarding done", {
        duration: 2000,
      });
    },

    onError: (err) => {
      toast.error(
        err.response?.data?.message ||
          "Something went wrong from onboarding mutation",
        {
          duration: 2000,
        },
      );
    },
  });

  return {mutationData, mutate, isPending, isSuccess};
};
