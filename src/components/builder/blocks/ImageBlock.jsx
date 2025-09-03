import React from 'react'

export default function ImageBlock({ url, alt, radius, align }){
  return (
    <div style={{ textAlign: align }}>
      <img src={url} alt={alt} style={{ borderRadius: radius }} className="inline-block max-w-full" />
    </div>
  )
}
