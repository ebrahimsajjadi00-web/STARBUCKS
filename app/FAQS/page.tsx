"use client";

import React from "react";
import Image from "next/image";
export default function Page() {
  return (
    <div className="">
      <div>
        <div className="bg-blue-200 h-90 sm:p-20">
          <h1 className="text-5xl font-bold text-red-600">Your favorite qustions</h1>
          <h1 className="text-5xl font-bold ">and our answers to them</h1>
        </div>
      </div>
      <h2 className="text-3xl font-bold mb-5">
        General Info.
      </h2>

      <details className="border-b py-5">
        <summary className="text-xl font-bold cursor-pointer">
          What is this Little Fashion?
        </summary>
        <p className="text-gray-500 mt-5">
          Little Fashion is free Bootstrap 5 website template for everyone.
        </p>
      </details>

      <details className="border-b py-5">
        <summary className="text-xl font-bold cursor-pointer">
          What is Tooplate website?
        </summary>
        <p className="text-gray-500 mt-5">
          Tooplate is a great website to download free HTML templates.
        </p>
      </details>

      <details className="border-b py-5">
        <summary className="text-xl font-bold cursor-pointer">
          How do I support your website?
        </summary>
        <p className="text-gray-500 mt-5">
          You can support our website by sharing it with friends.
        </p>
      </details>

      <h2 className="text-3xl font-bold mt-16 mb-5">
        About our products
      </h2>

      <details className="border-b py-5">
        <summary className="text-xl font-bold cursor-pointer">
          What is Fashion Design?
        </summary>
        <p className="text-gray-500 mt-5">
          Fashion design is the art of creating clothes.
        </p>
      </details>

      <details className="border-b py-5">
        <summary className="text-xl font-bold cursor-pointer">
          How do I use the product?
        </summary>
        <p className="text-gray-500 mt-5">
          You can use the product according to its instructions.
        </p>
      </details>

    </div>
  );
}
