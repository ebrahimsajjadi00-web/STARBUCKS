"use client"
import React from 'react'
import Image from 'next/image'
import { Menu } from 'lucide-react'

export default function Story() {
  return (
    <div>
      {/* Header */}
      <div className='flex flex-col md:flex-row justify-center items-center mt-10'>
        <div className='bg-blue-200 min-h-[480px] w-full md:w-1/2 p-10 md:p-20'>
          <h1 className='text-5xl md:text-6xl text-red-600 font-bold mt-8'>
            Company
          </h1>
          <h1 className='text-5xl md:text-6xl font-bold mt-8'>
            Fashion
          </h1>
        </div>

        <div className='bg-[url("/bussins.jpg")] h-[480px] w-full md:w-1/2 bg-cover bg-center'></div>
      </div>

    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    
      <div className='bg-gray-400 min-h-[500px] flex flex-col md:flex-row gap-8 justify-center items-center p-8'>

        <div className='bg-white h-[180px] w-full max-w-[370px] flex gap-6 justify-center items-center'>
          <div className='h-20 w-20 bg-black rounded-full bg-[url("/buuty.jpeg")] bg-cover'>
            
          </div>

          <div>
            <h1 className='text-2xl font-bold'>Don</h1>
            <h1 className='text-lg text-gray-500'>Product, VP</h1>
          </div>

          <button className='h-15 w-15 bg-blue-800 rounded-full'></button>
        </div>

        <div className='bg-white h-[180px] w-full max-w-[370px] flex justify-center items-center gap-6'>
          <div className='h-20 w-20 bg-black rounded-full bg-[url("/senir.jpeg")] bg-cover'>
            
          </div>

          <div>
            <h1 className='text-2xl font-bold'>Kelly</h1>
            <h1 className='text-lg text-gray-400'>Marketing</h1>
          </div>

          <button className='h-15 w-15 bg-blue-800 rounded-full '></button>
        </div>

        <div className='bg-white h-[180px] w-full max-w-[370px] flex justify-center items-center gap-6'>
          <div className='h-20 w-20 bg-black rounded-full bg-[url("/beautiful.jpeg")] bg-cover '></div>

          <div>
            <h1 className='text-2xl font-bold'>Marie</h1>
            <h1 className='text-lg text-gray-500'>Founder</h1>
          </div>

          <button className='h-15 w-15 bg-blue-800 rounded-full'></button>
        </div>

      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

      <div className='text-center'>
        <h1 className='text-6xl font-bold'>Customer love,</h1>
        <h1 className='text-6xl font-bold'> <span className='text-red-600'>little</span>Fashion</h1>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <div className='sm: ml-100 w-120 text-2xl '>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At magnam, nihil inventore ipsum quae similique porro! Maxime eligendi excepturi consequatur unde iure repudiandae velit. Mollitia, dolorem. Repellat ut itaque molestias!</p>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  )
}

