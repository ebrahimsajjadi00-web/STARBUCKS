
"use client"
import React from 'react'
import Image from 'next/image'

export default function page() {
  return (
    <div>

      <div className='sm:flex justify-center'>
        <div className='bg-blue-200 h-100sm: w-180 sm:p-20 h-100'>
          <h1 className='text-5xl font-bold'>Say hello to us</h1>
          <h1 className='text-5xl font-bold'>love to hear you</h1>
        </div>

        <div>
          <Image
            src="/pnone.jpg"
            alt="phone"
            height={500}
            width={600}
           className='w-170'/>
        </div>
      </div>

    
      <div className='flex justify-between gap-20 mt-10 px-10'>


        <div>
          <h1 className='text-4xl font-bold'>
            Lets <span className='text-red-600'>began</span>
          </h1>

          <br />

          <input type="text" placeholder='Full name'
            className='h-10 w-80 border p-2' />
          <br /><br />

          <input type="email" placeholder='Email address'
            className='h-10 w-80 border p-2' />
          <br /><br />

          <input type="text" placeholder='Subject'
            className='h-10 w-80 border p-2' />
          <br /><br />

          <textarea placeholder='Tell us about the project'
            className='h-30 w-80 border p-2' />
          <br /><br />

          <button className='h-15 w-35 bg-black text-white rounded-2xl font-bold'>
            Send
          </button>
        </div>

    
        <div className='flex gap-20'>

        
          <div className='flex flex-col gap-20'>
            <div>
              <h1>New Business</h1>
              <p>hello@company.company</p>
            </div>

            <div>
              <h1>Main Studio</h1>
              <p>studio@company.com</p>
            </div>
          </div>

        
          <div className='flex flex-col gap-20'>
            <div>
              <h1>New Business</h1>
              <p>hello@company.company</p>
            </div>

            <div>
              <h1>Main Studio</h1>
              <p>studio@company.com</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
