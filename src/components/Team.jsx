import React from "react";
import t1 from "../assets/images/team1.svg";
import t2 from "../assets/images/team2.svg";
import t3 from "../assets/images/team3.svg";
import t4 from "../assets/images/team4.svg";

const Team = () => {
  return (
    <div className="text-white gap-[27px]">
      <div className=" md:mx-auto">
        <h2 className="text-[44px] text-center ">
          Our incredible team
        </h2>
        <p className="text-[18px] text-center tracking-[-1px] text-[#B1B1B1]">
          Meet the people powering innovation, collaboration, and extraordinary
          results every day.
        </p>
      </div>
      <div className="grid grid-cols-4 place-items-center mt-[52px] gap-0">
        <div className="">
          <img
            src={t1}
            alt=""
            className=" border-1  border-[#4B4B4B] rounded-[10px] md:rounded-[20px]"
          />
          <h4 className="text-[24px] tracking-[-1px] font-extralight beyond">
            Lizarius Ghuna
          </h4>
          <p className="text-[18px] text-[#B1B1B1] tracking-[-1px] font-extralight">
            Cosmos head & Co founder
          </p>
        </div>
        <div>
          <img
            src={t2}
            alt=""
            className=" border-1 border-[#4B4B4B] rounded-[10px] md:rounded-[20px]"
          />
          <h4 className="text-[24px] tracking-[-1px] font-extralight beyond">
            Mehek Chopra
          </h4>
          <p className="text-[18px] text-[#B1B1B1] tracking-[-1px] font-extralight">
            Lead satellite
          </p>
        </div>
        <div>
          <img
            src={t3}
            alt=""
            className=" border-1 border-[#4B4B4B] rounded-[10px] md:rounded-[20px]"
          />
          <h4 className="text-[24px] tracking-[-1px] font-extralight beyond">
            Fred Thomas
          </h4>
          <p className="text-[18px] text-[#B1B1B1] tracking-[-1px] font-extralight">
            Bio-tech specialist
          </p>
        </div>
        <div>
          <img
            src={t4}
            alt=""
            className=" border-1 border-[#4B4B4B] rounded-[10px] md:rounded-[20px]"
          />
          <h4 className="text-[24px] tracking-[-1px] font-extralight beyond">
            Harry James
          </h4>
          <p className="text-[18px] text-[#B1B1B1] tracking-[-1px] font-extralight">
            Lead quantum processor
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;
