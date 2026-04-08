import Image from "next/image";
import React from "react";
import Heading from "../atoms/Heading";
import IngredienList from "../molecules/IngredienList";
import Tutorial from "../molecules/Tutorial";

type Props = {
  meal: any;
};

export default function RecipeSection({ meal }: Props) {

    const ingredientsObj = Array.from({ length: 20 }, (_, i) => i + 1)
  .map((num) => {
    const ingredient = meal?.[`strIngredient${num}` as keyof typeof meal];
    const measure = meal?.[`strMeasure${num}` as keyof typeof meal];
    if (ingredient && ingredient.trim() !== "") {
      return { name: ingredient.trim(), measure: measure?.trim() ?? "" };
    }
    return null;
  })
  .filter(Boolean) as { name: string; measure: string }[];

  return (
    <div className="py-10 flex flex-col gap-10">
      <div className="relative rounded-xl overflow-hidden h-64 md:h-120 flex items-center justify-center">
        {meal?.strMealThumb && (
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            fill
            className="object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <Heading title={meal?.strMeal} className="text-3xl!" />

      <div>
        <Heading title="Instructions" className="text-2xl!" />
        <p className="text-gray-500">{meal?.strInstructions}</p>
      </div>

      <IngredienList ingredients={ingredientsObj}/>

      <Tutorial link={meal?.strYoutube} />
    </div>
  );
}
