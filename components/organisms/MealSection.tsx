import React from "react";
import MealCard from "../molecules/MealCard";
import { useRouter } from "next/navigation";

type Prop = {
  meal: any[];
};

export default function MealSection({ meal }: Prop) {
    const router = useRouter()
  const handleClick = (idMeal:string) => {
    router.push('/meal/'+idMeal)
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
      {meal?.map((m, index) => (
        <button key={index} onClick={()=>handleClick(m.idMeal)}>
          <MealCard title={m.strMeal} imageLink={m.strMealThumb} />
        </button>
      ))}
    </div>
  );
}
