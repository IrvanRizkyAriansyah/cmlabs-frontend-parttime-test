"use client"

import IngredientSection from '@/components/organisms/IngredientSection'
import { useIngredients } from '@/hooks/useIngredients';
import React from 'react'

export default function page() {
  const { data, isLoading, error } = useIngredients();

  return (
    <div className='py-4'>
        <IngredientSection ingredients={data} />
    </div>
  )
}
