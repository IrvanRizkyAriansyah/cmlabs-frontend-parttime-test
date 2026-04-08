import { useQuery } from "@tanstack/react-query";
import { getMealDetail, getMealsByIngredient } from "@/services/api";

export const useMealsByIngredient = (ingredient: string) => {
  return useQuery({
    queryKey: ["meals", ingredient],
    queryFn: () => getMealsByIngredient(ingredient),
    enabled: !!ingredient, 
  });
};

export const useMealDetail = (id: string) => {
  return useQuery({
    queryKey: ["meal", id],
    queryFn: () => getMealDetail(id),
  });
};