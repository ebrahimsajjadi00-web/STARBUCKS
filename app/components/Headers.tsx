"use client"
import React from 'react'


export default function Headers() {
  return (
  <header className='flex justify-between p-8'>
    <div>
      <h1 className='font-bold text-2xl'>lobe</h1>
    </div>
    <div className=''>
      <ul className='flex gap-7 text-lg'>
        <li>Overiew</li>
        <li>Example</li>
        <li>Tour</li>
        <li>Blog</li>
        <li>Help</li>
      </ul>
    </div>

    <button className='bg-green-500 gont-bold h-15 w-35 rounded-4xl font-bold text-white  py-4 px-6 '>Dowload</button>
  </header>
  )
}
