import React from 'react'

export default function HeadingBlock({ text, align, size, color }){
  return <h2 style={{ textAlign: align, color, fontSize: size }} className="font-semibold tracking-tight">{text}</h2>
}
