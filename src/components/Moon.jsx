import React from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import moon from "../assets/images/moon.svg";

const Moon = () => {
  return (
    <div>
      <div className="flex pt-15">
        <div>
          <div className="text-white ">
            <h3 className="beyond text-[40px]">Moon watch view with NASA</h3>
            <p className="text-[18px]">
              Under the gaze of the Moon, we partnered with NASA to bring space
              closer than ever — a night of discovery, wonder, and breakthrough
              moments.
            </p>

            <div className="flex items-center gap-1">
              <IoIosCheckmarkCircle />
              <p>Educational Outreach</p>
            </div>
            <div className="flex items-center gap-1">
              <IoIosCheckmarkCircle />
              <p>Data Collaboration</p>
            </div>
            <div className="flex items-center gap-1">
              <IoIosCheckmarkCircle className="" />
              <p>Real-Time Public Engagement </p>
            </div>
          </div>
        </div>
        <div>
          <div className="w-full border rounded-2 ">
            <img className=" rounded-[30px]" src={moon} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Moon;
