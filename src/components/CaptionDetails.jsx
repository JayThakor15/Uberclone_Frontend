import React from "react";
import { CgNotes } from "react-icons/cg";
import { FaClockRotateLeft } from "react-icons/fa6";
import { IoSpeedometerOutline } from "react-icons/io5";
import { CaptionDataContext } from "../context/CaptionContext";
import { useContext } from "react";

const CaptionDetails = () => {
  const { caption } = useContext(CaptionDataContext);
  return (
    <div className="p-4">
      <div className="flex justify-between items-center">
        <div className="p-3 flex gap-2 justify-center items-center mt-2">
          <img
            src="../../public/driver.png"
            alt=""
            srcset=""
            className="h-14 w-14 rounded-full shadow-xl"
          />
          <h2 className="text-xl font-bold capitalize">
            {caption.fullname.firstname + " " + caption.fullname.lastname}
          </h2>
        </div>
        <div>
          <div>
            <h4 className="text-2xl font-bold">₹192</h4>
            <p>Earned</p>
          </div>
        </div>
      </div>
      <div className="p-4 flex items-center bg-orange-300 rounded-lg h-32 justify-between">
        <div className="text-center flex flex-col gap-1">
          <FaClockRotateLeft className="text-4xl ml-5 text-white" />
          <h4 className="text-lg font-medium">10.2</h4>
          <p className="text-sm font-medium">Hours online</p>
        </div>
        <div className="text-center flex flex-col gap-1">
          <IoSpeedometerOutline className="text-4xl ml-5 text-white" />
          <h4 className="text-lg font-medium">10.2</h4>
          <p className="text-sm font-medium">Hours online</p>
        </div>
        <div className="text-center flex flex-col gap-1">
          <CgNotes className="text-4xl text-white ml-5" />
          <h4 className="text-lg font-medium">10.2</h4>
          <p className="text-sm font-medium">Hours online</p>
        </div>
      </div>
    </div>
  );
};

export default CaptionDetails;
