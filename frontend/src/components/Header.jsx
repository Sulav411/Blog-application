import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="h-16.25 max-w-[80vw] mx-auto flex justify-between items-center">
      <Link to={"/"}>
        <h1 className="text-xl font-bold text-purple-600 tracking-wide">
          BlogWorld
        </h1>
      </Link>
      <nav>
        <ul className="flex gap-10 items-center">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/allblogs">All Blogs</Link>
          </li>
        </ul>
      </nav>
      <div className="flex gap-10">
        <button className="text-white bg-purple-600 px-7.5 py-2 rounded-lg">
          <Link to={"/login"}>Login</Link>
        </button>
        <button className="text-white bg-purple-600 px-7.5 py-2 rounded-lg">
          <Link to={"/signup"}>SignUp</Link>
        </button>
      </div>
    </header>
  );
};

export default Header;