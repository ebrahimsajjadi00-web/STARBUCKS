import { headers } from 'next/headers';
import Link from 'next/link';
import React from 'react'
const navs = [
    {id: 1, title: "Home", href: "/"},
    {id: 2, title: "Story", href: "/story"},
    {id: 3, title: "Product", href: "/Product"},
    {id: 4, title: "FAQs", href: "/FAQS"},
    {id: 5, title: "Contact", href: "/Contact"},
];

export default function Header() {
  return (
    <header className='flex items-center justify-between px-4 py-5 sm:px-10 '>
        <div>
            <h1 className='text-xl font-bold'><span className='text-red-600'>Little</span>Fashion</h1>
        </div>
        <nav className='hidden sm:flex items-center gap-8'>
            {navs.map ((e) =>(
                <div className=''key={e.id}
                >
                <Link  href={e.href} className='text-gray-600 hover: text-green-600  transition '>{e.title}</Link>
                </div>
            ))}
        </nav>
        <div className='flex gap-4 text-xl'>
            <h1>🤍</h1>
            <h1>🤍</h1>
        </div>
    </header>
  )
}
