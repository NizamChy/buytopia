import React from "react";
import Image from "next/image";
import { GoArrowUpRight } from "react-icons/go";

const HomeBanner = () => {
  return (
    <div className="min-h-screen">
      <div className="lg:flex min-h-[60vh] max-w-screen-xl mx-auto pt-20">
        <div className="lg:w-[40%]">
          <h2 className="pt-10 lg:pt-28 text-3xl text-center lg:text-start lg:text-4xl font-semibold lg:w-3/4 lg:mt-28 text-[#260b0b]">
            Don’t miss our daily <br /> amazing deals.
          </h2>
          <p className="text-center lg:text-start mx-auto lg:mx-0 text-sm md:text-base px-5 md:px-0 md:w-3/4 text-gray-500 mt-10">
            Welcome to BuyTopia – Your One-Stop Online Shop!
            <br />
            🛍️ Get top-quality essentials at unbeatable prices.
            <br />
            🚚 Delivered right to your doorstep!
            <br />
            📩 Message us on Messenger <br />
            💬 or WhatsApp 📱 to place your order!
          </p>

          <div className="flex justify-center lg:justify-start">
            <button className=" mt-10 bg-primary hover:bg-primary text-white py-2 px-4">
              <span className="flex gap-1">
                <span>Shop Now</span>

                <span className="mt-0.5 text-xl">
                  <GoArrowUpRight />
                </span>
              </span>
            </button>
          </div>
        </div>

        <div className="lg:w-[60%] ">
          <div className="lg:ml-36 lg:mt-20">
            <div className="flex gap-1 px-3 lg:px-0">
              <Image
                src="/images/home-banner.png"
                width={1042}
                height={1042}
                alt="home-banner"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
