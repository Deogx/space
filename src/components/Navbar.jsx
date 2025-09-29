import React from "react";
import myimage from "../assets/images/image1.svg";

const Navbar = () => {
  return (
    <header className="text-white border-b-1 sticky top-0 bg-black">
      <nav className=" layout flex justify-between items-center">
        <div className="flex gap-10 items-center justify-between">
          <div className="border rounded-xl py-2 px-3">
            <img src={myimage} alt="" className="text-white" />
          </div>
          <div className="hidden md:flex gap-5 items-center border rounded-xl py-2 px-3 text-[18px]">
            <a href="">Home</a>
            <a href="">Projects</a>
            <a href="">Resources</a>
            <a href="">Blogs</a>
            <a href="">About</a>
          </div>
        </div>
        <div>
          <button className="bg-white text-black rounded-xl py-2 px-3">
            Sign up
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
