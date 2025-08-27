import React from "react";
import { Link } from "react-router-dom";
import { BiHomeAlt } from "react-icons/bi";
const Header = () => {
  return (
    <div>
      {" "}
      <img
        src="../../public/Picsart_24-12-11_22-12-07-121.png"
        className="absolute w-1/4 py-7 ml-5"
        alt=""
      />
      <Link className="fixed bg-white rounded-full" to="/home">
        <BiHomeAlt className="fixed top-7 bg-white rounded-full p-1 right-4 text-4xl " />
      </Link>
    </div>
  );
};

export default Header;
