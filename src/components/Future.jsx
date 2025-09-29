import React from "react";
import myfut1 from "../assets/images/fut1.svg";
import myfut2 from "../assets/images/fut2.svg";
import myfut3 from "../assets/images/fut3.svg";

const Future = () => {
  return (
    <div>
      <div>
        <h3 className="text-white beyond text-center text-[22px] w-full items-center tracking-tight mt-12 ">
          Powering the future with <br /> quantum automation
        </h3>
        <p className="text-[#B1B1B1] text-center text-[9px] mt-0.5">
          We innovate at the forefront of technology, crafting <br /> solutions
          that shape the future.
        </p>
      </div>
      <div className="p-10">
        <div className="grid  text-white grid-cols-3 gap-0.5 border-1 rounded-2xl border-gray-700 p-1 m-4  mx-auto">
          <div className="rounded ">
            <img src={myfut1} alt="" />
            <h5 className="text-[12px]">Space & Satellite Tech</h5>
            <p className="text-[#B1B1B1] text-[9px]">
              Connecting earth through advanced space tech.{" "}
            </p>
          </div>
          <div>
            <img src={myfut2} alt="" />
            <h5 className="text-[12px]">Quantum Processing</h5>
            <p className="text-[#B1B1B1] text-[9px]">
              Next-gen speed through quantum breakthroughs.
            </p>
          </div>
          <div>
            <img src={myfut3} alt="" />
            <h5 className="text-[12px]">BioTech Integration</h5>
            <p className="text-[#B1B1B1] text-[9px]">
              Where biology meets intelligent technology.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Future;
