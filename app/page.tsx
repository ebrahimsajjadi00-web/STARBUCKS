
// "use client";

// import { useState } from "react";

// const products = [
//   {
//     id: 1,
//     name: "MacBook Pro M3",
//     category: "Laptops",
//     price: 1899,
//     image:
//       "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700",
//     tag: "BEST SELLER",
//   },
//   {
//     id: 2,
//     name: "AirPods Pro",
//     category: "Audio",
//     price: 249,
//     image:
//       "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=700",
//     tag: "POPULAR",
//   },
//   {
//     id: 3,
//     name: "Apple Watch",
//     category: "Accessories",
//     price: 399,
//     image:
//       "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=700",
//     tag: "NEW",
//   },
//   {
//     id: 4,
//     name: "iPhone 15 Pro",
//     category: "Phones",
//     price: 999,
//     image:
//       "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",
//     tag: "TRENDING",
//   },
// ];

// type CartItem = {
//   id: number;
//   quantity: number;
// };

// export default function Home() {
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [cartOpen, setCartOpen] = useState(false);
//   const [checkoutOpen, setCheckoutOpen] = useState(false);
//   const [orderSuccess, setOrderSuccess] = useState(false);

//   const filteredProducts = products.filter((product) => {
//     return (
//       product.name.toLowerCase().includes(search.toLowerCase()) &&
//       (category === "All" || product.category === category)
//     );
//   });

//   function addToCart(id: number) {
//     setCart((previous) => {
//       const existing = previous.find((item) => item.id === id);

//       if (existing) {
//         return previous.map((item) =>
//           item.id === id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...previous, { id, quantity: 1 }];
//     });
//   }

//   function increase(id: number) {
//     setCart((previous) =>
//       previous.map((item) =>
//         item.id === id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   }

//   function decrease(id: number) {
//     setCart((previous) =>
//       previous
//         .map((item) =>
//           item.id === id
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   }

//   function removeItem(id: number) {
//     setCart((previous) =>
//       previous.filter((item) => item.id !== id)
//     );
//   }

//   const cartCount = cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   const totalPrice = cart.reduce((total, item) => {
//     const product = products.find((p) => p.id === item.id);
//     return total + (product?.price ?? 0) * item.quantity;
//   }, 0);

//   return (
//     <main className="store">
//       <nav className="navbar">
//         <a href="#" className="logo">
//           NOVA<span>.</span>
//         </a>

//         <div className="nav-links">
//           <a href="#">Home</a>
//           <a href="#products">Products</a>
//           <a href="#about">About</a>
//           <a href="#contact">Contact</a>
//         </div>

//         {!checkoutOpen && !orderSuccess && (
//   <button
//     className="checkout-button"
//     onClick={() => setCheckoutOpen(true)}
//   >
//     Proceed to Checkout
//   </button>
// )}

// {checkoutOpen && !orderSuccess && (
//   <form
//     className="checkout-form"
//     onSubmit={(e) => {
//       e.preventDefault();
//       setOrderSuccess(true);
//     }}
//   >
//     <h2>Checkout</h2>

//     <input
//       type="text"
//       placeholder="Full Name"
//       required
//     />

//     <input
//       type="email"
//       placeholder="Email Address"
//       required
//     />

//     <input
//       type="tel"
//       placeholder="Phone Number"
//       required
//     />

//     <textarea
//       placeholder="Delivery Address"
//       required
//     />

//     <div className="checkout-summary">
//       <span>Total Amount:</span>
//       <strong>${totalPrice.toFixed(2)}</strong>
//     </div>

//     <button type="submit" className="checkout-button">
//       Place Order
//     </button>

//     <button
//       type="button"
//       className="remove-button"
//       onClick={() => setCheckoutOpen(false)}
//     >
//       Back to Cart
//     </button>
//   </form>
// )}

// {orderSuccess && (
//   <div className="order-success">
//     <h2>🎉 Order Submitted!</h2>
//     <p>Thank you for shopping with NOVA.</p>
//     <p>Your order has been received successfully.</p>
//   </div>
// )}
//       </nav>

//       {cartOpen && (
//         <section className="cart-panel">
//           <div className="cart-heading">
//             <h2>Your Shopping Cart</h2>
//             <button onClick={() => setCartOpen(false)}>
//               ✕
//             </button>
//           </div>

//           {cart.length === 0 ? (
//             <p>Your cart is empty.</p>
//           ) : (
//             <>
//               {cart.map((item) => {
//                 const product = products.find(
//                   (p) => p.id === item.id
//                 );

//                 if (!product) return null;

//                 return (
//                   <div className="cart-item" key={item.id}>
//                     <div>
//                       <h3>{product.name}</h3>
//                       <p>${product.price} × {item.quantity}</p>
//                     </div>

//                     <div className="quantity-controls">
//                       <button onClick={() => decrease(item.id)}>
//                         −
//                       </button>

//                       <strong>{item.quantity}</strong>

//                       <button onClick={() => increase(item.id)}>
//                         +
//                       </button>

//                       <button
//                         className="remove-button"
//                         onClick={() => removeItem(item.id)}
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   </div>
//                 );
//               })}

//               <div className="cart-total">
//                 Total: ${totalPrice.toLocaleString("en-US")}
//               </div>

//               <button
//                 className="checkout-button"
//                 onClick={() =>
//                   alert("Checkout will be available in the next step!")
//                 }
//               >
//                 Continue to Checkout
//               </button>
//             </>
//           )}
//         </section>
//       )}

//       <section className="hero">
//         <div className="hero-content">
//           <span className="hero-label">
//             THE FUTURE IS HERE
//           </span>

//           <h1>
//             Technology
//             <br />
//             Meets <span>Style.</span>
//           </h1>

//           <p>
//             Discover premium technology products
//             designed to make your life smarter,
//             easier and better.
//           </p>

//           <a href="#products" className="primary-button">
//             Explore Products →
//           </a>
//         </div>

//         <div className="hero-image">
//           <img
//             src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000"
//             alt="Technology workspace"
//           />
//         </div>
//       </section>

//       <section className="features">
//         <div>
//           <span>🚚</span>
//           <h3>Free Shipping</h3>
//           <p>On orders over $100</p>
//         </div>

//         <div>
//           <span>🛡️</span>
//           <h3>Secure Payment</h3>
//           <p>Secure shopping experience</p>
//         </div>

//         <div>
//           <span>⭐</span>
//           <h3>Premium Quality</h3>
//           <p>Quality products</p>
//         </div>
//       </section>

//       <section className="products" id="products">
//         <div className="section-heading">
//           <div>
//             <span className="section-label">
//               OUR COLLECTION
//             </span>
//             <h2>Featured Products</h2>
//           </div>

//           <input
//             type="text"
//             placeholder="Search products..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="search-input"
//           />
//         </div>

//         <div className="categories">
//           {[
//             "All",
//             "Laptops",
//             "Phones",
//             "Audio",
//             "Accessories",
//           ].map((item) => (
//             <button
//               key={item}
//               onClick={() => setCategory(item)}
//               className={category === item ? "active" : ""}
//             >
//               {item}
//             </button>
//           ))}
//         </div>

//         <div className="product-grid">
//           {filteredProducts.map((product) => (
//             <article className="product-card" key={product.id}>
//               <div className="product-image">
//                 <span className="product-tag">
//                   {product.tag}
//                 </span>

//                 <img src={product.image} alt={product.name} />
//               </div>

//               <div className="product-info">
//                 <span>{product.category}</span>
//                 <h3>{product.name}</h3>

//                 <div className="product-bottom">
//                   <strong>${product.price}</strong>

//                   <button onClick={() => addToCart(product.id)}>
//                     + Add
//                   </button>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>

//         {filteredProducts.length === 0 && (
//           <p className="empty-message">
//             No products found.
//           </p>
//         )}
//       </section>

//       <section className="about" id="about">
//         <span>WHY NOVA?</span>
//         <h2>More Than Just Technology.</h2>
//         <p>
//           We bring together innovation, quality and
//           modern design to give you a better shopping
//           experience.
//         </p>
//       </section>

//       <footer id="contact">
//         <h2>NOVA<span>.</span></h2>
//         <p>Technology for a better tomorrow.</p>
//         <p>© 2026 NOVA STORE. All rights reserved.</p>
//       </footer>
//     </main>
//   );
// }



// "use client";

// import { useState } from "react";

// export default function Home() {
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   function handleClick() {
//     if (firstName || lastName || email) {
//       setMessage("Please fill in all fields");
//       return;
//     }

//     setMessage(
//       `Welcome ${firstName} ${lastName}! Your email is ${email}`
//     );
//   }

//   return (
//     <div className="h-100 w-300 border">
//       <div className="flex-">
//         <h1>Create Your Account</h1>
//         <p>Enter your information below</p>

//         <input
//           type="text"
//           placeholder="First Name"
//           value={firstName}
//           onChange={(e) => setFirstName(e.target.value)} />

//         <input
//           type="text"
//           placeholder="Last Name"
//           value={lastName}
//           onChange={(e) => setLastName(e.target.value)}
//          /> 

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <button onClick={handleClick}>
//           Submit
//         </button>

//         <h3 className="">{message}</h3>
//       </div>
//     </div>
//   );
// }
// import React, { useState } from 'react'

// export default function page() {
//   const [show, setshow] = useState<boolean>(true);
//   const [text, setText] = useState<string> ("")
//   const [display, setdisplay] = useState("");

//   function handleClick () {
//     if (text.trim () === "") return
//     setshow (false)
//     setdisplay (text) ;
//     setText ("")
//   }

//   return (
//     <div className='flex flex-col justify-center items-center h-80 w-80 bg-pink-500 rounded-2xl ' >
//       <h1 className='bg-blue-500 border rounded-1xl w-50 h-15 '>Register From</h1>
//       <form className='bg-amber-500 text-white f'>
//         <input type="text" placeholder='Name' className='bg-green-500 text-white  border rounded-1xl w-50 '/>
//         <h1 className='border w-50 '>send</h1>
//       </form>
//     </div>
//   )
// }




// "use client"
// import React, { useState } from 'react'

// export default function Page() {
//   const [name, setname] = useState<string>("")
//   const [lasname, setLastName] = useState <string> ("");
//   const [display, setdisplay] = useState <string>("");
//   const [massage, setmassage] = useState <string>("")

//     function  handleClick  (){
//       if (!name|| !lasname|| !display) {
//         setmassage ("Error")
//       } else {
//         setmassage(`Welcome ${name} ${lasname} ${display}`)
//     }
//     }
//   return (
//     <div className='bg-green-500 h-60 w-70 p-10 flex-col flex gap-3'>
//       <input
//         value={lasname}
//         onChange={(e) => setLastName(e.target.value)}
//         placeholder="Last Name"
//       className='bg-amber-500 borber rounded-md'   />

//       <input
//         value={display}
//         onChange={(e) => setdisplay(e.target.value)}
//         placeholder="Display"
//       className='bg-blue-500 border'    />

      
//       <p>{massage}</p>
//       <input
//   value={name}
//   onChange={(e) => setname(e.target.value)}
//   placeholder="Name"
//    className='bg-pink-500'  />

//    <button onClick={handleClick}>Submit</button>

      
//     </div>
//   )
// }


// "use client"
// import Image from "next/image";
// import Link from "next/link";

// export default function Page() {
//   return (
//     <div>
//       <Image
//         src="/ncm1.jpg"
//         alt="ncm1"
//         height={450}
//         width={450}
//       />

     
//      <Link href={"/about"}></Link>
//       <br />
//        <p h-100 w-80>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum perspiciatis quasi doloremque fugit doloribus suscipit culpa perferendis voluptates dicta voluptatem ad in eum ullam error voluptas, magnam repellendus earum obcaecati.</p>
//       <Image src={"/ncm2.jpg"} alt="ncm2" height={200} width={200}/>
//       <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio numquam, quos vitae temporibus iusto blanditiis nulla nam consequuntur quae suscipit eveniet in? Porro dolorum ipsum aliquid modi obcaecati consectetur perspiciatis.</p>
//     </div>
//   );
  
// }
// "use client"
// import React from 'react'

// import Image from 'next/image'

// export default function page() {
//   return (
//     <div className=''>
//     <div className='flex gap-3 justify-between bg-black h-10 items-center px-3'>
//       <div className='text-white'>INSTRUMENT</div>
//       <div className=' text-white flex gap-5'>
//         <h3>WHAT WE DO </h3>
//         <h3>WHO WE ARE</h3>
//         <h3>BING HERE</h3>
//         <h3>CAREES</h3>
//       </div>
//     </div>
//     <div className='min-h-screen pt-40 px-5 '>
//       <p className='class '>Build. Grow. Serve.</p>
//       <p className='text-white w-80'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus, nulla provident aspernatur velit distinctio earum at similique ipsum quam blanditiis quasi quibusdam dolorem sequi voluptatem vel voluptas. Atque, esse laborum.</p>
//       <br />
//       <button className='w-25 h-10 bg-blue-500 border rounded-1xl '>Learn More.</button>

//     </div >
//     <Image src={"/fff.jpg"} alt='fff'height={500} width={500} className='min-h-screen justify-center px-5  mx-auto' />
//     <br />
//     <br />
//     <div className='text-white text-4xl text-center '>
//     <p>We enrich human lives through</p>
//     <p>the thoughtful application of</p>
//     <p>design and technology</p>
//     </div>
//     <br />
//     <br />
//     <div className='flex gap-60 ps-10'>
//       <Image src={"/shoe3.jpg"} alt='shoe' height={400} width={400}/>
//       <div className='text-white  '>
//         <p className='w-90 p-8'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolores temporibus, quisquam officia atque praesentium cupiditate illum repellendus dolor, cum obcaecati, veritatis earum fuga. Rerum facilis unde fuga quae deserunt voluptatum.</p>
//         <button className='bg-blue-500 h-10 w-30 rounded-2xl'>Learn More</button>
//       </div>
//     </div>
//     <br />
//     <br />
//     <div className='flex gap-90 justify-around p-10'>
//       <div className='text-white h-70 w-70 p-5'>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore ut cum, recusandae odio consectetur doloremque cumque placeat amet quibusdam ratione debitis dolores quam voluptatum veritatis provident est maiores nisi corrupti?</p>
//         <br />
//         <button className='h-10 w-30 bg-blue-500 rounded-2xl '>Learn More</button>
//       </div>
//       <Image src={"/ggg.jpg"} alt='shoe' height={400} width={400}/>
//     </div>
//     <br />
//     <br />
//     <div className='flex gap-60 ps-10'>
//       <Image src={"/hh.jpeg"} alt='shoe' height={400} width={400}/>
//       <div className='text-white  '>
//         <p className='w-90 p-8'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolores temporibus, quisquam officia atque praesentium cupiditate illum repellendus dolor, cum obcaecati, veritatis earum fuga. Rerum facilis unde fuga quae deserunt voluptatum.</p>
//         <button className='bg-blue-500 h-10 w-30 rounded-2xl'>Learn More</button>
//       </div>
//     </div>
//     </div>
//   )
// }


// "use client";
// import Image from 'next/image';
// import React from 'react';

// export default function Page() {
//   return (
//     <div className="bg-gray-300 min-h-screen p-4 ">
//       <div className="bg-blue-500 flex gap-150 h-12 p-2.5">
//         <h1 className=''>MONOGRAM</h1>
//         <div className="flex gap-8 ">
//           <h3>HOW IT WORKS</h3>
//           <h3>WORKFLOWS</h3>
//           <h3>BLOG</h3>
//           <h3>SUPPORT</h3>
//           <h3>SHOP</h3>
//         </div>
//       </div>
//       <div className=' text-4xl justify-center  items-center mt-60 '>
//         <div className='text-center '>
//       <p>A CONSOLE FOR</p>
//       <p>EVERY WORKFLOW</p>
//       </div>
//       </div>
//       <br />
//       <br />
//       <br />
//       <div className='bg-gray-500 p-5 text-white '>
//         <div className='flex gap-120'>
//         <div className=' w-full'>
//             <Image src={"/sheoe1.jpg"} alt='sheo' width={400 } height={400} className='object-cover relative'/>
    
//             <div className='flex'>
//              <div>
//             <h2 className='text-purple-900'>MINI CONSOLE</h2>
//             <p>Ideal for everyday shortcut. Adaptable to any worlkflows</p>
//             </div>
//             <div>$1200</div>
//             </div>
//         </div>
//         <div className=' w-full'>
//             <Image src={"/sheoe1.jpg"} alt='sheo' width={400 } height={400} className='object-cover relative'/>
            
//             <div className='flex'>
//                 <div>
//             <h2 className='text-purple-950'>MINI CONSOLE</h2>
//             <p>Ideal for everyday shortcut. Adaptable to any worlkflows</p>
//             </div>
//             <div>$3000</div>
//             </div>
//         </div>
//         </div>
//         <br />
//         <br />
//         <div className='flex gap-120  '>
//         <div className=' w-full'>
//             <Image src={"/sheoe1.jpg"} alt='sheo' width={400 } height={400} className='object-cover relative'/>

//             <div className='flex'>
//             <div>
//             <h2 className='text-purple-900'>MINI CONSOLE</h2>
//             <p>Ideal for everyday shortcut. Adaptable to any worlkflows</p>
//             </div>
//             <div>$2500</div>
//             </div>
//         </div>
//         <div className=' w-full'>
//             <Image src={"/sheoe1.jpg"} alt='sheo' width={400 } height={400} className='object-cover relative'/>

//             <div className='flex'>
//             <div>
//             <h2 className='text-purple-900'>MINI CONSOLE</h2>
//             <p>Ideal for everyday shortcut. Adaptable to any worlkflows</p>
//             </div>
//             <div>$4600</div>
//             </div>
//         </div>
//         </div>
        
//       </div>
//       <div className='p-4'>
//       <div className='bg-gray-500 h-100 w-300 text-cent p-27 text-center justify-center '>
//             <h1 className='text-5xl'>CREATE YOUR OWN CONSOLE</h1>
//             <br />
//             <h1>Add-on to make it perfect</h1>
//         </div>
//         </div>
//         <br />
//         <br />
//         <div className='flex gap-15 justify-center'>
//             <div>
//             <div className='bg-[url(/ggg.jpg)] h-55 w-90 bg-cover relative'>
//             <button className='px-2 py-1 bg-amber-500 right-0 absolute mt-2'>PREE-FREE</button>
//             </div>
//             <div className='flex gap-50'>
//                 <div>
//                     <h1>MONOGRAM</h1>
//                     <h1>CASRRYING CASE</h1>
//                 </div>
//                 <div>50$</div>
//             </div>
//             </div>

//             <div>
//             <div className='bg-[url(/ggg.jpg)] h-55 w-90 bg-cover relative'>
//             <button className='px-2 py-1 bg-amber-500 right-0 absolute mt-2'>PREE-FREE</button>
//             </div>
//             <div className='flex gap-50'>
//                 <div>
//                     <h1>MONOGRAM</h1>
//                     <h1>CASRRYING CASE</h1>
//                 </div>
//                 <div>50$</div>
//             </div>
//             </div>

//             <div>
//             <div className='bg-[url(/ggg.jpg)] h-55 w-90 bg-cover relative'>
//             <button className='px-2 py-1 bg-amber-500 right-0 absolute mt-2'>PREE-FREE</button>
//             </div>
//             <div className='flex gap-50'>
//                 <div>
//                     <h1>MONOGRAM</h1>
//                     <h1>CASRRYING CASE</h1>
//                 </div>
//                 <div>50$</div>
//             </div>
//             </div>
//         </div>
//     </div>
//   );
// }



"use client"
import React from 'react'
import Image from 'next/image'


export default function Page() {
  return (
    <div>

  {/* First Section */}
  <div className="flex flex-col lg:flex-row items-center justify-between gap-10 p-8">

    <div>
      <h1 className="text-4xl">Sell online courses,</h1>
      <h1 className="text-4xl">coaching sessions,</h1>
      <h1 className="text-4xl">webiners, workshops,</h1>
      <h1 className="text-4xl">ebooks, and anything you</h1>

      <br />

      <p className="max-w-80">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        Libero ipsa hic quo consequatur cupiditate dolor!
      </p>

      <br />

      <button className="h-10 w-40 rounded-2xl bg-blue-700 text-white">
        Create free Account
      </button>
    </div>

    <div>
      <Image
        src="/ggg.jpg"
        alt="ggg"
        height={400}
        width={400}
        className="h-auto w-full max-w-[400px] border border-blue-500"
      />
    </div>

  </div>

  {/* Second Section */}
  <div className="p-8">
    <h1 className="text-center text-2xl text-black">
      All you to do is make the product. Podia takes care of the
    </h1>

    <h1 className="text-center text-2xl text-black">
      details for you
    </h1>

    <p className="mx-auto max-w-2xl text-center">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Maiores, consectetur. Ipsa, molestias?
    </p>
  </div>

  {/* Cards Section */}
  <div className="flex flex-wrap justify-center gap-10 p-8">

    <div>
      <div className="h-10 w-10 rounded-3xl bg-pink-300"></div>

      <h1>Checkout and sales are handled for you</h1>

      <h6 className="w-50 text-xs">
        Lorem ipsum dolor sit amet consectetur,
        adipisicing elit. Eligendi, non.
        Ipsam non nostrum distinctio rem autem veritatis.
      </h6>
    </div>

    <div>
      <div className="h-10 w-10 rounded-3xl bg-pink-300"></div>

      <h1>Checkout and sales are handled for you</h1>

      <h6 className="w-50 text-xs">
        Lorem ipsum dolor sit amet consectetur,
        adipisicing elit. Eligendi, non.
        Ipsam non nostrum distinctio rem autem veritatis.
      </h6>
    </div>

    <div>
      <div className="h-10 w-10 rounded-3xl bg-pink-300"></div>

      <h1>Checkout and sales are handled for you</h1>

      <h6 className="w-50 text-xs">
        Lorem ipsum dolor sit amet consectetur,
        adipisicing elit. Eligendi, non.
        Ipsam non nostrum distinctio rem autem veritatis.
      </h6>
    </div>

  </div>

  {/* Products Section */}
  <div className="text-center p-8">
    <h1 className="text-xl">
      What Kinds of Products can you sell with Podia?
    </h1>

    <p className="text-sm">
      Lorem ipsum dolor sit, amet consectetur adipisicing elit.
      Iure non obcaecati.amet consectetur adipisicing
    </p>

    <p className="text-sm">
      Lorem ipsum dolor sit amet consectetur.
    </p>
  </div>

  {/* Courses Section */}
  <div className="flex flex-col lg:flex-row items-center justify-between gap-10 p-8">

    <div>
      <h1 className='text-2xl'>Beautiful online courses you can build in</h1>
      <h1 className='text-2xl'>moments</h1>

      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        Necessitatibus id cupiditate.
      </p>

      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        Atque illum repudiandae.
      </p>

      <p>for you</p>

      <button className="text-purple-950">
        learn more about courses
      </button>
    </div>

    <div>
      <Image
        src="/ggg.jpg"
        alt="ghghg"
        height={400}
        width={400}
        className="h-auto w-full max-w-[400px]"
      />
    </div>

  </div>

  {/* Review Section */}
  <div className="p-8 text-center">

    <div className="flex justify-center gap-1">
      <h1>🤍</h1>
      <h1>🤍</h1>
      <h1>🤍</h1>
      <h1>🤍</h1>
      <h1>❤</h1>
    </div>

    <h1>
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Nostrum dolor voluptatum quibusdam soluta omnis.
    </h1>

    <h1>made it super easy</h1>

  </div>

  {/* Downloads Section */}
  <div className="flex flex-col lg:flex-row items-center justify-between gap-10 p-8">

    <div>
      <h1 className='text-2xl'>Ebooks templates, and any file type you can</h1>
      <h1 className='text-2xl'>think of</h1>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        Illum, ipsam autem? Sunt autem.
      </p>

      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        Excepturi pariatur omnis ipsam.
      </p>

      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
      </p>

      <button className="text-purple-950">
        learn more about download
      </button>
    </div>

    <div>
      <Image
        src="/ggg.jpg"
        alt="ebooks"
        height={400}
        width={400}
        className="h-auto w-full max-w-[400px]"
      />
    </div>

  </div>

  {/* Last Review Section */}
  <div className="p-8 text-center">

    <div className="flex justify-center gap-1">
      <h1>🤍</h1>
      <h1>🤍</h1>
      <h1>🤍</h1>
      <h1>🤍</h1>
      <h1>❤</h1>
    </div>

    <h1>
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Nostrum dolor voluptatum quibusdam soluta omnis.
    </h1>

    <h1>made it super easy</h1>

  </div>


  <div className='bg-purple-950 h-50 w-180 rounded-1xl ml-80 p-20 text-center text-white text-1x200 '>
    <h1 className='text-2xl'>Get your free POdia account</h1>
    <p className='text-xs'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam ab vel omnis vitae </p>
    <br />
    <button className='bg-purple-400 text-white h-8 w-30  rounded-2xl'>Sign up free</button>
  </div>

</div>
  )}



