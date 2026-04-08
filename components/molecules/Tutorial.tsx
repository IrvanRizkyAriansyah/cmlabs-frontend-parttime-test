import React from 'react'
import Heading from '../atoms/Heading'
import YouTubeVideo from '../atoms/YoutubeVideo'

type Props = {
    link: string
}

export default function Tutorial({link}:Props) {
  return (
    <div>
        <Heading title="Tutorial" className="text-2xl!" />
        <YouTubeVideo youtubeLink={link} />
    </div>
  )
}
