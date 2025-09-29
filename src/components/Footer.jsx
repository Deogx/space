import React from 'react'
import myimage from "../assets/images/image1.svg";
import { FaRedditAlien } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { GrFacebookOption } from "react-icons/gr";
import { RiTwitterXFill } from "react-icons/ri";


const Footer = () => {
  return (
    <footer className="bg-black mt-10">
      <div className="layout bg-black text-white gap-10 md:flex">
        <div className="p-7 border rounded-[30px]  text-[#898989]">
          <img src={myimage} alt="logo" className="pb-4 " />
          <h1 className=" text-xl">
            Our unparalleled voyages transform the dream of <br /> space travel
            into a tranquil reality, inviting you to <br /> discover the
            universe with peace and wonder.
          </h1>
          <p className="pb-2 mt-18">Location:</p>
          <h2 className="text-xl">35, Austin bridge, Lagos, Nigeria.</h2>
        </div>
        <div className="gap-[30px] md:flex">
          <div className=" gap-[15px] flex flex-col">
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Home
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Project
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Blogs
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              About
            </h1>
          </div>
          <div className="flex flex-col gap-[15px]">
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Terms
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Privacy Notice
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Legal Policies
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              Partnership
            </h1>
          </div>
          <div className="flex flex-col gap-[15px]">
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              <RiTwitterXFill />
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              <GrFacebookOption />
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              <FaLinkedinIn/>
            </h1>
            <h1 className="border border-[#1E1E1E] text-[#898989] px-[49px] py-[26px] rounded-[30px] w-[222px] h-[85px] text-center">
              <FaRedditAlien/>
            </h1>
          </div>
        </div>
      </div>
      <div className="py-10 layout">
        <p className="text-[#898989] border border-[#1E1E1E] text-center rounded-[12px] py-1.5">
          Copyright Quickrooms {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

export default Footer