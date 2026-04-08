import React from 'react'

type Props = {
    title: string | React.ReactElement
    subtitle?: string | React.ReactElement
    className?: string
}

export default function Heading({title, subtitle, className}:Props) {
  return (
    <div className='flex flex-col gap-2'>
      <h1 className={`font-serif font-bold text-foreground text-4xl md:text-5xl lg:text-6xl text-balance ${className}`}>
        {title}
      </h1>
      <p>{subtitle}</p>
    </div>
  )
}
