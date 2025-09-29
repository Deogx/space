import React from "react";
import myimage2 from "../assets/images/image2.svg";
import myimage3 from "../assets/images/image3.svg";
import myimage4 from "../assets/images/image4.svg";


const Hero = () => {
  return (
    <section>
      <div className="layout flex flex-col lg:flex-row justify-between items-center text-white gap-10 pt-15">
        <div className="text-center lg:text-start ">
          <div>
            <div className="mx-auto lg:mx-0 flex gap-3 bg-[#FFFFFF12] rounded-2xl px-2 items-center w-[300px] ">
              <img src={myimage2} alt="" />
              <p>Join over 34k happy clients</p>
            </div>
            <h1 className="beyond text-3xl  md:text-[80px] my-3.5">
              Beyond Space Beyond Limit.
            </h1>
            <p className="text-[#B1B1B1]">
              We innovate at the forefront of technology, <br /> crafting
              solutions that shape the future.
            </p>
          </div>
          <div>
            <button className="flex my-2 justify-center h-[50px] w-[183px] gap-2.5  items-center text-black bg-[#FFFFFF] rounded-[20px] mx-auto lg:mx-0">
              Get started <img className="size-10 " src={myimage4} alt="" />
            </button>
          </div>
        </div>
        <div>
          <img src={myimage3} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
