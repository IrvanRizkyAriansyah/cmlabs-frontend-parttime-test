"use client"
import RecipeSection from '@/components/organisms/RecipeSection'
import { useMealDetail } from '@/hooks/useMeals'
import { useParams } from 'next/navigation'
import React from 'react'

export default function page() {
  const {id} = useParams()
  const {data, isLoading, error} = useMealDetail(id?.toString() ?? '')
  
  return (
    <div>
      <RecipeSection meal={data}/>
    </div>
  )
}
