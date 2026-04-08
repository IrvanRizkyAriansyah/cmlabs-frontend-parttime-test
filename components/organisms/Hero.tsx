import React from 'react'
import Heading from '../atoms/Heading'
import SearchInput from '../molecules/SearchInput'

type Props= {
  setIngredient: any
}

export default function Hero({setIngredient}:Props) {
  return (
    <div className='py-10 flex flex-col justify-center gap-3 w-fit md:h-175 h-140 -mt-16'>
        <Heading title={<>Discover Culinary <span className="text-[#eb4000]">Magic</span></>} />
        <h1 className=''>
            
        </h1>
        <p className='text-foreground text-lg max-w-2xl leading-relaxed'>
            Explore thousands of delicious recipes by ingredients. Find your next favorite meal and discover new cooking inspirations.
        </p>

        <div className='mt-4'>
        <SearchInput onSearch={setIngredient} placeholder={'Search by ingredient...'}/>
        </div>
    </div>
  )
}
