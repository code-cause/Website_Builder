import React from 'react'

export default function TextBlock({ text, align, size, color }){
  return <p style={{ textAlign: align, color, fontSize: size }} className="leading-relaxed">{text}</p>
}
