import React from "react";
import myimage4 from "../assets/images/image4.svg";

const Earth = () => {
  return (
    <div>
      <div className="text-white pt-15">
        <div className="">
          <h2 className="text-[44px] beyond text-center tracking-[-1px]">
            Stay in the Loop, Beyond Earth
          </h2>
          <p className="text-[18px] text-center text-[#B1B1B1] tracking-[-1px]">
            Join our cosmic circle — get the latest mission updates,
            behind-the-scenes insights, <br /> and discoveries sent straight to
            your inbox. No spam, just pure space magic.
          </p>
        </div>
        <div className="mt-10 relative flex justify-center">
          <form className="">
            <input
              type="text"
              placeholder="Enter mail"
              className="text-[#4B4B4B] w-70 bg-black border border-[#4B4B4B] rounded-[32px] p-4 md:w-90"
            />
            <button className="flex bg-white text-black absolute right-6 md:right-118 top-2 rounded-[32px] px-2 items-center ">
              Subscribe <img src={myimage4} alt="" className="size-10" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Earth;
