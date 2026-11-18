

// export interface Users {
//   name:string;
//   age: number;
//   job:string;
// }





// export default function Home () {
//   const name: string = "Ali";
//   const age: number = 28;
//   const bike: boolean = true;
//   const names: string[] = ["Ali","jawad","Mustafa"]
//   const ages: number[] = [1, 2, 3, 4]
//   const others: (string | number)[] =["Ali", 13]
//   const users: Users = {
//     name: "Ali",
//     age: 25,
//     job: "teacher"
//   }
//   return(
//     <div>
//       <h1>Helo world </h1>
//       <h1>{name}</h1>
//       <h1>1 + 1</h1>
//       <h1>1 + 1</h1>
//       <h3>{age + 2}</h3>
//       <h3>{bike}</h3>
//       <h1>{names}</h1>
//       <h2>{ages}</h2>
//       <h1>{users.job}</h1>

//     </div>
//   )
// }


// const id = [
//   {id: 1, name: "ali", job: "doctor", age: 17, lastname: "Ahmadi", car: true },
//   {id: 2, name: "Ahmad", age: 34, home: false, job:"Police", lastname: "Mohammadi", phone: true},
//   {id: 1, name:"Hassan", ag: 23, job: "farmar", lastname: "Sajjadi", phone: true, home: false}
// ]


// export default function Page() {
//   const name: string = "ali"
//   const age: number = 17
//   const job: string = "doctor"
//   const lastname: string = "Ahmadi"
//   const car: boolean = true;

//    const names: string = "Ahmad"
//   const ages: number = 34
//   const homes: boolean = false;
//   const jobs: string = "Police"
//   const lastnames: string ="Mohammadi"
//   const phones: boolean = true;

//   const namez: string = "Hassan"
//   const agz: number = 23;
//   const jobz: string = "farmer"
//   const phonez: boolean = true;
//   const homez: boolean = false;
//   const lastnamez: string = "Sajjadi"
//   return(
//     <div>
//       <h1>{name}</h1>
//       <h2>{job}</h2>
//       <h2>{age}</h2>
//       <h1>{lastname}</h1>
//       <h1>{car}</h1>

//       <h1>{names}</h1>
//       <h2>{jobs}</h2>
//       <h2>{ages}</h2>
//       <h1>{lastnames}</h1>
//       <h1>{homes}</h1>
//       <h1>{phones}</h1>

//       <h1>{namez}</h1>
//       <h2>{jobz}</h2>
//       <h2>{agz}</h2>
//       <h1>{lastnamez}</h1>
//       <h1>{homez}</h1>
//       <h1>{phonez}</h1>
      
//     </div>
//   )
// }
// "use client"
// import React, { useState } from 'react'

// export default function page() {
//   const [count, setcount] = useState<number> (0)
//   return (
    // <div className='flex min-h-screen justify-center items-center'>
    //     <div className='bg-white -500 -200 space-x-0.5 h-90 w-90 flex flex-col space-y-5 justify-center items-center'>
    //       <h1 className='text-white'>log in</h1>
    //       <button className='bg-cyan-500 -50 h-8 w-80 box-2 rounded-2xl-'>Email pr phone number</button>
    //       <button className='bg-cyan-500 -50 h-8 w-80 rounded-1 xl border-green-500 border-2'>password</button>
    //       <h1 className='text-blue-500 '>forget password</h1>
    //       <button className='bg-blue-500 h-8 w-80'>Log innp </button>
          
    //       <hr />
    //       <h3>Not a member?  <span className='text-green-500'>Signup now</span>  </h3>
    //     </div>
    //     </div>
    // <div>
    //   <button>Add</button>
    //   <button>Minus</button>
    //   <button>Zero</button>
    //   <h1>{count}</h1>
//     // </div>
//   )
// }

// "use client"
// import React, { useState } from 'react'

// export default function Page() {
//   const [count, setCount] = useState<number> (0);
//   const handleAdd = () => {
//     setCount (count + 1)
//     const handle = () => {
//       setCount (count + 2)
//     }
//   }
//   return (
//     <div className='ml-100 '>
//       <button onClick={handleAdd} className='bg-orange-500 h-10 w-20 mr-2 ' >Add</button>
//       <button onClick={() => setCount (count - 1) } className='bg-amber-500 h-10 w-20  mr-2  '>Minus</button>
//       <button onClick={() => setCount (0)} className='bg-amber-600 h-10 w-20 '>Zero</button>
//       <h1>{count}</h1>
//     </div>
//   )

// }



// "use client"
// import { write } from 'fs';
// import React, { useState } from 'react'

// export default function File() {
//   const [type, settype] = useState ("");
//   const [click, setsumbit] = useState<string> ("")
//   const handleclick = () => {
//     setsumbit ("welcome" + type)
//   }
//   const [writde, setwrite] = useState ("")
//   const [jeeep, setjeeep] = useState <string> ("");
//   const hanlejeeep = () => {
//     setjeeep ("Happy Birthday" + writde);

//   }
  
//   return(
//     <div className="h-90  flex flex-col w-90  gap-10 justify-center items-center bg-green-400 border-green-500 rounded-2xl ">
//       <input type="type" value={type} onChange={(e) => settype (e.target.value)} className = "border border-green-500 border-2 bg-amber-500 space-x-1.5  " />
//       <button onClick={handleclick}>Add</button>
//       <h1>{click}</h1>
//       <input type="writde"  value={writde}  onChange={(r) => setwrite( r.target.value)} className="border border-blue-500  border-2  bg-pink-500"/>
//       <button onClick={hanlejeeep}>page</button>
//       <h1>{jeeep}</h1>
      
//     </div>
//   )

// }

