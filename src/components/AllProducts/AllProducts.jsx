"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { PiShoppingCartLight } from "react-icons/pi";
import { TbCurrencyTaka } from "react-icons/tb";

const AllProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/products.json");
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h2 className="text-2xl font-semibold text-[#464242] pb-10 ps-5 lg:ps-0">
        All Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 md:gap-10 justify-center items-center w-full px-10 lg:px-0">
        {products.map((product, i) => (
          <div className="mb-8 mt-2 cursor-pointer group" key={i}>
            <div className="border rounded-lg w-full mx-auto hover:shadow-lg transition-shadow duration-300">
              <Image
                className="object-cover w-full rounded-t-lg"
                src={product.images[0]}
                width={500}
                height={500}
                alt={product.name}
              />
              <div className="p-3">
                <div className="h-10 md:h-12">
                  <h5 className="text-sm md:text-base font-semibold text-[#464242] line-clamp-2 overflow-hidden">
                    {product.name}
                  </h5>
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-sm font-semibold text-primary flex items-center">
                    <span>
                      <TbCurrencyTaka />
                    </span>{" "}
                    {product.price.toFixed(2)}
                  </p>

                  <a href="https://wa.me/+8801865231563" target="_blank">
                    <button className="flex items-center bg-primary text-white  font-semibold py-1 px-2 rounded">
                      <PiShoppingCartLight className="text-lg mr-1" />
                      <span className="text-sm">Buy</span>
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
