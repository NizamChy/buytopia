import React from "react";
import HomeBanner from "@/components/HeroSection/HomeBanner";
import FeaturedProducts from "@/components/FeaturedProducts/FeaturedProducts";
import AllProducts from "@/components/AllProducts/AllProducts";

const page = () => {
  return (
    <>
      <HomeBanner />

      <AllProducts />
      {/* <FeaturedProducts /> */}
    </>
  );
};

export default page;
