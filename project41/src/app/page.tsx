"use client";
import React from "react";

const product = {
  id: 1,
  name: "ONEPLUS 8",
  price: "PKR 173,000",
  img: "/oneplus.jpeg", // apni image public folder me daal dein
};

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-100 via-indigo-50 to-white px-6 py-12 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl border border-indigo-300 p-10 flex flex-col md:flex-row items-center gap-10 max-w-5xl w-full">
        
        {/* Image Left */}
        <div className="flex-1 flex justify-center">
          <img
            src={product.img}
            alt={product.name}
            className="w-full max-w-md h-auto rounded-xl shadow-lg border border-indigo-200"
          />
        </div>

        {/* Text Right */}
        <div className="flex-1">
          <h1 className="text-5xl font-extrabold text-indigo-800 mb-6 drop-shadow">
            {product.name}
          </h1>
          <p className="text-gray-700 text-xl mb-6">{product.price}</p>
          <button className="bg-indigo-700 text-white px-8 py-3 rounded-lg text-lg hover:bg-indigo-900 transition">
            Buy Now
          </button>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
