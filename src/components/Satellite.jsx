import React from "react";
import mysat from "../assets/images/sat1.svg";
import { IoIosCheckmarkCircle } from "react-icons/io";

const Satellite = () => {
  return (
    <div>
      <div className="grid grid-cols-2  p-2 items-center pt-15">
        <div className="w-full border rounded-2 ">
          <img className=" rounded-[30px]" src={mysat} alt="" />
        </div>
        <div className="text-white ">
          <h3 className="beyond text-[40px]">K2-11 Satellite Launch</h3>
          <p className="text-[18px]">
            Lifting the future: K2-11 has launched — unlocking new frontiers in
            space communication and earth observation.
          </p>

          <div className="flex items-center gap-1">
            <IoIosCheckmarkCircle />
            <p>Over 100,000 viewers participated live</p>
          </div>
          <div className="flex items-center gap-1">
            <IoIosCheckmarkCircle />
            <p>Led by Liz.co & NASA scientists.</p>
          </div>
          <div className="flex items-center gap-1">
            <IoIosCheckmarkCircle className="" />
            <p>Lunar surface data for joint research on future missions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Satellite;
