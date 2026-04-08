import React from 'react'
import Heading from '../atoms/Heading'
import SearchInput from './SearchInput'

type Props = {
    name: string,
    count: number,
    onSearch: (search:any)=>void,
    placeholder?: string
}

export default function HeaderSection({name, count, onSearch, placeholder='Search...'}:Props) {
  return (
    <div className='flex flex-col gap-10 h-96 justify-center'>
        <Heading title={<>Meals with <span className='text-orange-500 capitalize'>{name}</span></>} subtitle={`Discover ${count} delicious meals featuring this ingredient`}/>
        <SearchInput onSearch={onSearch} placeholder={placeholder}/>
    </div>
  )
}
