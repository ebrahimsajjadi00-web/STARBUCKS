
import React from 'react'
const navs = [
  {id: 1, title: "home", href: "/"},
  {id: 2, title: "price", href: "/"},
  {id: 3, title: "about", href: "/"},
  {id: 4, title: "call", href: "/"},
  
];

export default function Headers() {
  return (
    <div className='sm:flex sm:justify-between sm: p-10'>
      <div className='hidden sm:flex sm: gap-10'>
        {navs.map ((m)=>(
          <div className=''key={m.id} >
            <Link href={m.href}>{m.title}</Link>
          </div>
        ))}
      </div>
      <div className=' float-end'>
        <button className='bg-purple-800 h-15 w-27 rounded-full'>register</button>
      </div>
    </div>
  )
}
