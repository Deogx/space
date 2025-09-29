import React from "react";
import myimage1 from "../assets/images/spon1.svg";
import myimage2 from "../assets/images/spon3.svg";
import myimage3 from "../assets/images/spon4.svg";
import myimage4 from "../assets/images/spon5.svg";
import myimage5 from "../assets/images/spon6.svg";

const Partner = () => {
  const partners = [
    myimage1,
    myimage5,
    myimage3,
    myimage4,
    myimage5,
    myimage2,
    myimage4,
    myimage5,
    myimage2,
  ];
  return (
    <section className="text-white pt-15">
      <div className="flex justify-between gap-2 overflow-x-scroll">
        {partners.map((image, index) => {
          return (
            <img
              src={image}
              key={index}
              alt="partners"
              className=" border-1 border-[#4B4B4B] rounded-[10px] md:rounded-[20px]"
            />
          );
        })}
      </div>
    </section>
  );
};

export default Partner;
