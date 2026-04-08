"use client";
import HeaderSection from "@/components/molecules/HeaderSection";
import MealSection from "@/components/organisms/MealSection";
import { useMealsByIngredient } from "@/hooks/useMeals";
import { useParams } from "next/navigation";
import React, { useState, useMemo } from "react";

export default function Page() {
  const { name } = useParams();
  const { data, isLoading, error } = useMealsByIngredient(
    name?.toString() ?? "",
  );

  const [searchTerm, setSearchTerm] = useState("");

  const filteredMeals = useMemo(() => {
    if (!data) return [];
    if (!searchTerm) return data;
    return data.filter((meal:any) =>
      meal.strMeal.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const handleSearchMeal = (value: string) => {
    setSearchTerm(value);
  };

  return (
    <>
      <HeaderSection
        name={name?.toString() ?? ""}
        count={filteredMeals.length}
        onSearch={handleSearchMeal}
      />
      <MealSection meal={filteredMeals} />
    </>
  );
}