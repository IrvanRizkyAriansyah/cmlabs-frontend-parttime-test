import Link from 'next/link'
import React from 'react'

export default function Header() {
    const menu = [
        {link: '/', label: 'Home'},
        {link: '/ingredients', label: 'Ingredients'},
    ]

  return (
    <div className='p-4 flex justify-between items-center w-full mx-auto border-b-2 border-orange-600/20 sticky top-0 z-10 bg-orange-50'>
        <h1 className='font-serif font-bold text-foreground text-base md:text-lg text-primary'>MealApp</h1>

        <div className='flex gap-5'>
            { menu.map((m, index)=> (
                <Link href={m.link} key={index} className='hover:text-orange-500'>{m.label}</Link>
            ))
            }
        </div>
    </div>
  )
}
