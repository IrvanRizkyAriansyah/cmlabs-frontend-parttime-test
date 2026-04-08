const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const getIngredients = async () => {
  const res = await fetch(`${BASE_URL}/list.php?i=list`);
  const data = await res.json();
  return data.meals;
};

export const getMealsByIngredient = async (ingredient: string) => {
  const res = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
  const data = await res.json();
  return data.meals;
};

export const getMealDetail = async (id: string) => {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  const data = await res.json();
  return data.meals[0];
};