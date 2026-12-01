import React from 'react'
import Image from 'next/image'

export default function Footer() {
  return (
    <div className='bg-black grid-cols-3 text-center text-white sm:flex sm:h-100 sm:gap-50 sm:p-10 h-120
    p-5'>
        <div>
            <h1 className='text-2xl font-bold'>Little Fashion</h1>
            <br />
            <p className='text-lg'>Copyright @ 2026 Litte Fashion </p>
            <p className='text-lg'>Designed by Tooplate</p>
        </div>



        <div>
            <h1 className='text-2xl font-bold'>Sitemp</h1>
            <br />
            <p className='text-lg'>Story</p>
            <p className='text-lg'>Privacy Policy</p>
            <p className='text-lg'>Conact</p>
        </div>


        <div className=''>
            <p className='text-lg'>Products</p>
            <p className='text-lg'>FAQS</p>
        </div>
        

        <div>
            <h1 className='text-2xl font-bold'>Social</h1>
            <br />

            <div className='flex gap-2 justify-center'>
                <div className='h-10 w-10 bg-white rounded-full p-2'>
                    <Image src={"/facebook.png"} alt='facebook' height={15}  width={15} className=''/>
                </div>
                <div className='h-10 w-10 bg-white rounded-full p-3'>
                    <Image src={"/youtube.png"} alt='you' height={50} width={50}/>
                </div>
                <div className='h-10 w-10 bg-white rounded-full p-3'>
                    <Image src={"/twitter.png"} alt='twitter' height={20} width={20}/>
                </div>
        
            </div>
        </div>
    </div>
  )
}
