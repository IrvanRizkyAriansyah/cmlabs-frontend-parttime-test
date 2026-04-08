import React from 'react'
import Heading from '../atoms/Heading'
import IngredientCard from '../molecules/IngredientCard'
import { useRouter } from 'next/navigation'

type Props = {
    ingredients: any[]
}

export default function IngredientSection({ingredients}:Props) {
    const router = useRouter()
    const handleClick = (ingredient:string) => {
        router.push('ingredients/'+ingredient)
    }

  return (
    <div>
        <Heading title='Browse Ingredients' subtitle='Select any ingredient to see all meals that contain it' className='md:text-4xl! text-2xl'/>
    
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
        {
            ingredients?.map((i, index)=> (
                <button className='cursor-pointer' onClick={()=>handleClick(i.strIngredient)} key={index} >
                    <IngredientCard title={i.strIngredient} imageLink={i.strThumb}/>
                </button>
            ))
        }
        </div>
    </div>
  )
}
