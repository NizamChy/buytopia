"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiShoppingCart } from "react-icons/fi";

const Navbar = () => {
  return (
    <div>
      <nav className="flex items-center justify-between   lg:px-28 px-4 py-5 fixed bg-white w-full top-0 z-30">
        <div className="">
          <Link href="/">
            <Image src="/images/logo.png" width={200} height={170} alt="logo" />
          </Link>
        </div>

        <ul className="flex items-center justify-between gap-6 text-slate-900">
          <button>
            <li className="cursor-pointer  rounded-full  px-6 py-2  text-2xl">
              <FiShoppingCart />
            </li>
          </button>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
