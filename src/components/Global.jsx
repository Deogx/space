import React from 'react'
import global from "../assets/images/global.svg"

const Global = () => {
  return (
    <div>
      <div className="text-white items-center pt-15">
        <h1 className="text-center text-[58px] beyond">
          Creating global impact
        </h1>
        <img className=" rounded-[30px]" src={global} alt="map" />
      </div>
    </div>
  );
}

export default Global