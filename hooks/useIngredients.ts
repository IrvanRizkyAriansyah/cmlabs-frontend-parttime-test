import { getIngredients } from "@/services/api";
import { useQuery } from "@tanstack/react-query";

export const useIngredients = () => {
  return useQuery({
    queryKey: ["ingredients"],
    queryFn: getIngredients,
  });
};