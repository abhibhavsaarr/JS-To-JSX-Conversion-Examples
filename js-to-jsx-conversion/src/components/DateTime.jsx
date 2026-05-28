import React from 'react'

export default function DateTime() {
    const date= new Date().toLocaleDateString();
    const time= new Date().toLocaleTimeString();
  return (
    <div>
      <h1>date: {date}</h1>
    <h1>time: {time}</h1>

      
    </div>
  )
}
