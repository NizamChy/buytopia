"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import { MdArrowForwardIos, MdArrowBackIos } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [countdown, setCountdown] = useState({
    hours: 10,
    minutes: 56,
    seconds: 21,
  });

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

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prevCountdown) => {
        let { hours, minutes, seconds } = prevCountdown;

        const totalSeconds = hours * 3600 + minutes * 60 + seconds;
        const remainingSeconds = totalSeconds > 0 ? totalSeconds - 1 : 0;

        hours = Math.floor(remainingSeconds / 3600);
        minutes = Math.floor((remainingSeconds % 3600) / 60);
        seconds = remainingSeconds % 60;
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-24 min-h-[80vh]">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center mx-5 lg:mx-0">
          <h2 className="text-2xl font-semibold mb-4 lg:mb-0 lg:my-10">
            Featured
          </h2>

          <div className="hidden lg:block">
            <Link href="/products">
              <button className="mt-10 bg-transparent hover:bg-primary text-primary font-semibold hover:text-[#260b0b] py-2 px-4 border border-primaryhover:border-transparent rounded">
                View All
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative lg:max-w-[1390px] mx-auto">
        <button className="custom-swiper-button-prev-f absolute left-0 top-1/2 transform -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-10 h-10 bg-[#DFDCD9] rounded-full cursor-pointer">
          <MdArrowBackIos className="text-2xl text-grayishOlive ms-2" />
        </button>
        <button className="custom-swiper-button-next-f absolute right-0 top-1/2 transform -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-10 h-10 bg-[#DFDCD9] rounded-full cursor-pointer">
          <MdArrowForwardIos className="text-2xl text-grayishOlive" />
        </button>

        <Swiper
          slidesPerView={2.2}
          spaceBetween={10}
          loop={true}
          navigation={{
            nextEl:
              ".custom-swiper-button-next-f, .custom-swiper-button-next-mobile-f",
            prevEl:
              ".custom-swiper-button-prev-f, .custom-swiper-button-prev-mobile-f",
          }}
          breakpoints={{
            400: { slidesPerView: 2.2, spaceBetween: 10 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 30 },
          }}
          modules={[Navigation, Pagination]}
          className="mySwiper px-5 lg:px-0"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <Link href={`/product/${product.slug}`}>
                <div className="mb-8 mt-2 cursor-pointer group">
                  <div className="border rounded-lg w-36 lg:w-52 mx-auto hover:shadow-lg transition-shadow duration-300">
                    <Image
                      className="object-cover h-40 lg:h-52 w-full rounded-t-lg"
                      src={product.images[0]}
                      width={500}
                      height={500}
                      alt={product.name}
                    />
                    <div className="p-3">
                      <h5 className="mb-2 text-sm font-semibold text-[#464242]">
                        {product.name}
                      </h5>
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-semibold text-primary">
                          $ {product.price.toFixed(2)}
                        </p>
                        <button className="flex items-center bg-primary hover:bg-[#e27f1e] hover:text-white text-[#260b0b] font-semibold py-1 px-2 rounded">
                          <PiShoppingCartLight className="text-lg mr-1" />
                          <span className="text-sm">Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default FeaturedProducts;
