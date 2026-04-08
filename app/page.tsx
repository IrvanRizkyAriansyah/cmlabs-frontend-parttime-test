"use client"

import Hero from "@/components/organisms/Hero";
import IngredientSection from "@/components/organisms/IngredientSection";
import { useIngredients } from "@/hooks/useIngredients";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter()
  const { data, isLoading, error } = useIngredients();

  const setIngredient = (value:string) => {
    if (value) {
      router.push('/ingredients/'+value)
    }
  }
  
  return (
    <>
    <Hero setIngredient={setIngredient}/>
    <IngredientSection ingredients={data}  />
    </>
  );
}
