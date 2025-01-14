import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const date = new Date();
  const fullYear = date.getFullYear();

  return (
    <div className="container">
      <div className="py-20">
        <hr />
        <div className="text-center pt-10">
          <Link
            href="/"
            className="flex items-center justify-center mb-5 text-2xl font-semibold text-gray-900"
          >
            <Image src="/images/logo.png" width={200} height={170} alt="logo" />
          </Link>

          <p className="block text-sm text-center text-gray-500">
            © BuyTopia All rights reserved {fullYear}
          </p>

          <ul className="flex justify-center mt-5 space-x-2">
            <li>
              <Link
                href="https://www.facebook.com/share/1BNQnzEYVv/"
                prefetch={false}
                target="_blank"
              >
                <div className="text-gray-500 hover:text-gray-900">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              </Link>
            </li>
            <li>
              <Link
                href="https://wa.me/+8801865231563"
                prefetch={false}
                target="_blank"
                className="text-gray-500 hover:text-gray-900 text-2xl"
              >
                <FaWhatsapp />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
