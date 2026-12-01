import React from "react";

export default function Product() {
  return (
    <div>
      <div className="h-100 bg-blue-300 text-6xl font-bold p-20  ">
        <h1 className="">Choose your</h1>
        <h1>favorite </h1>
      </div>
      <br />
      <br />
      <br />
      <br />
      <div>
        <h1>New Arrival</h1>
      </div>

      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Product 1 */}
          <div>
            <div className='bg-[url("/pot.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between hover:shadow-2xl'>
              <button className="bg-white h-8 px-4">New Arrival</button>

              <h1 className="text-2xl">🤍</h1>
            </div>

            <div className="flex justify-between mt-4">
              <div>
                <h1 className="text-2xl font-bold">Tree Pot</h1>
                <p className="text-gray-500">Original package from house</p>
              </div>
              <h1>$25</h1>
            </div>
          </div>

          {/* Product 2 */}
          <div>
            <div className='bg-[url("/pot.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>
              <button className="bg-white h-8 px-4">New Arrival</button>

              <h1 className="text-2xl">🤍</h1>
            </div>

            <div className="flex justify-between mt-4">
              <div>
                <h1 className="text-2xl font-bold">Tree Pot</h1>
                <p className="text-gray-500">Original package from house</p>
              </div>
              <h1>$25</h1>
            </div>
          </div>

          {/* Product 3 */}
          <div>
            <div className='bg-[url("/pot.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>
              <button className="bg-white h-8 px-4">New Arrival</button>

              <h1 className="text-2xl">🤍</h1>
            </div>

            <div className="flex justify-between mt-4">
              <div>
                <h1 className="text-2xl font-bold">Tree Pot</h1>
                <p className="text-gray-500">Original package from house</p>
              </div>
              <h1>$25</h1>
            </div>
          </div>
        </div>

        <br />
        <br />
        <br />
        <div>
          <h1>New Arrival</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Product 1 */}
        <div>
          <div className='bg-[url("/glass.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>
            <button className="bg-white h-8 px-4">New Arrival</button>

            <h1 className="text-2xl">🤍</h1>
          </div>

          <div className="flex justify-between mt-4">
            <div>
              <h1 className="text-2xl font-bold">Tree Pot</h1>
              <p className="text-gray-500">Original package from house</p>
            </div>
            <h1>$25</h1>
          </div>
        </div>

        {/* Product 2 */}
        <div>
          <div className='bg-[url("/bottle.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>
            <button className="bg-white h-8 px-4">New Arrival</button>

            <h1 className="text-2xl">🤍</h1>
          </div>

          <div className="flex justify-between mt-4">
            <div>
              <h1 className="text-2xl font-bold">Tree Pot</h1>
              <p className="text-gray-500">Original package from house</p>
            </div>
            <h1>$25</h1>
          </div>
        </div>

        {/* Product 3 */}
        <div>
          <div className='bg-[url("/dirty.jpeg")] bg-cover bg-center h-[350px] p-2 flex justify-between'>
            <button className="bg-white h-8 px-4">New Arrival</button>

            <h1 className="text-2xl">🤍</h1>
          </div>

          <div className="flex justify-between mt-4">
            <div>
              <h1 className="text-2xl font-bold">Tree Pot</h1>
              <p className="text-gray-500">Original package from house</p>
            </div>
            <h1>$25</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
