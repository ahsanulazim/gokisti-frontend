"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-30 ${
        scrolled ? "bg-main shadow-md" : "bg-transparent"
      }`}
      data-theme="dark"
    >
      <div className="navbar max-w-360 mx-auto px-5">
        <div className="navbar-start">
          <div className="flex-none lg:hidden">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost drawer-button"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <Link href="/">
            <Image
              className="w-35"
              src="/branding/logo-dark.svg"
              alt="Gokisti Logo"
              width={219}
              height={28}
            />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu xl:menu-lg menu-horizontal px-1 font-semibold">
            <li>
              <Link href="/">হোম</Link>
            </li>
            <li>
              <Link href="/#">কিস্তি ক্যালকুলেটর</Link>
            </li>
            <li>
              <Link href="/#">কেন গোকিস্তি?</Link>
            </li>
            <li>
              <Link href="/#">মতামত</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <Link href="/login">
            <button className="btn xl:btn-lg btn-main-secondary">লগিন</button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
