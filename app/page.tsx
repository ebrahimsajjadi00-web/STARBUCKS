
"use client"
import Image from 'next/image'

export default function Home() {
  return (
    <div className="relative w-fit px-5 sm:  ">

      <Image
        src="/woman.jpeg"
        alt="woman"
        height={800}
        width={1220}
        className="block "
      />

      <div className="absolute top-10 left-10  text-white  sm:p-20 ">

        <h1 className="text-4xl font-bold mb-4">
          Cool Fashion
        </h1>

        <p className="text-lg">
          Little fashion template comes with total Html
        </p>

        <p className="text-lg mb-6">
          pages provide by tamplat website
        </p>

        <button className="bg-black text-white px-6 py-3">
          LEARN ABOUT US
        </button>

      </div>
      <div className='p-5'>
        <h1 className='text-center text-3xl font-bold'>Get started with <span className='text-red-600'>Little</span>Fashion</h1>
      </div>
      <div className='sm:flex sm:gap-40 gap-8 p-16 grid'>
        <div>
          <h1 className='text-2xl font-bold text-red-500'>Inroduction</h1>
          <h1 className='text-2xl font-bold text-gray-500'>How we work?</h1>
          <h1 className='text-2xl font-bold text-gray-500'>Capabilites</h1>
        </div>
        <div>
          <Image src={"/b3.jpg"} alt='b3 'height={600} width={600}/>
        </div>
        <div>
          <h1 className='text-2xl font-bold '>Good Design</h1>
          <h1 className='text-2xl font-bold'>Ideas for your fashion</h1>
          <p className=''>LIttle fashion templates coms with sign in 
             <br /> sign in pages products listing</p>
          <p className='w-'>produccts details,about, FQAS,and cintact page .</p>
          <p>sicce this Hempalte is based on </p>
          <p>Bootstrap 5 css library, you can you need</p>
        </div>
      </div>


      <div className='sm:flex sm:gap-2 sm:p-5 '>
        <div>
          <Image src={"/b3.jpg"} alt='b3' height={600} width={700}/>
        </div>
        <div className='bg-blue-300 sm:p-9 sm:w-200 p-5 '>
          <h1 className='text-4xl font-bold'> <span className='text-red-600'>Retail</span> shop owners</h1>
          <p className='text-2xl'>Cridits go to Unsplash and FreePik website for</p>
          <p className='text-2xl'>imges  used in this little Fashion by Tooplate</p>
          <br />
          <p>Explore Products</p>
        </div>
      </div>
      <div className="p-8">

  <h1 className="text-3xl font-bold mb-8">
    Featured Products
  </h1>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

  {/* Product 1 */}
  <div>
    <div className='bg-[url("/pot.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>

      <button className="bg-white h-8 px-4">
        New Arrival
      </button>

      <h1 className="text-2xl">🤍</h1>
    </div>

    <div className="flex justify-between mt-4">
      <div>
        <h1 className="text-2xl font-bold">Tree Pot</h1>
        <p className="text-gray-500">
          Original package from house
        </p>
      </div>
      <h1>$25</h1>
    </div>
  </div>

  {/* Product 2 */}
  <div>
    <div className='bg-[url("/pot.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>

      <button className="bg-white h-8 px-4">
        New Arrival
      </button>

      <h1 className="text-2xl">🤍</h1>
    </div>

    <div className="flex justify-between mt-4">
      <div>
        <h1 className="text-2xl font-bold">Tree Pot</h1>
        <p className="text-gray-500">
          Original package from house
        </p>
      </div>
      <h1>$25</h1>
    </div>
  </div>

  {/* Product 3 */}
  <div>
    <div className='bg-[url("/pot.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>

      <button className="bg-white h-8 px-4">
        New Arrival
      </button>

      <h1 className="text-2xl">🤍</h1>
    </div>

    <div className="flex justify-between mt-4">
      <div>
        <h1 className="text-2xl font-bold">Tree Pot</h1>
        <p className="text-gray-500">
          Original package from house
        </p>
      </div>
      <h1>$25</h1>
    </div>
  </div>
</div>
</div>
<br />
<br />
<br />
<br />
<br />
<br />
<div className=''>
<h1 className="cursor-pointer hover:text-red-500 hover:underline transition-all duration-300 text-center font-bold">
  VIEW ALL PRODUCTS
</h1>
</div>
<br />
<br />
<br />
<br />
<br />


</div>
)
}

