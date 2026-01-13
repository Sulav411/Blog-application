import React, { useState } from "react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  function passwordVisible() {
    setShowPassword(true);
  }

  function passwordInvisible() {
    setShowPassword(false);
  }

  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <div className="bg-white p-8 rounded-[10px] shadow-[8px_8px_40px_rgba(0,0,0,0.1)]  h-112 w-100 ">
          <h2 className="text-[35px] font-bold mb-6 text-center text-[#7f56d9]">Login</h2>
          <form>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-[17px] font-semibold">
                Username
              </label>
              <input
                className="w-full px-3 py-2 border rounded-lg outline-none"
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 text-[17px] font-semibold">
                Password
              </label>
              <div className="flex border rounded-lg justify-between items-center pr-2">
                <input
                className="w-full px-3 py-2  rounded-lg outline-none"
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />
              <button
                onMouseEnter={passwordVisible}
                onMouseLeave={passwordInvisible}
              >
                <i className={`fas ${showPassword? "fa-eye-slash": "fa-eye"} cursor-pointer opacity-70 `}></i>
              </button>
              </div>
              
            </div>
            <div className="flex justify-between">
              <label>
                <input type="checkbox" id="rememberme" />
                <span className="ml-1 ">Remember me</span>
              </label>
              <div>
                <a href="forgotpass" className="hover:text-[#7f56d9]">Forgot Password?</a>
              </div>
            </div>
            <button
              className="w-full bg-[#7F56D9] text-white py-2 rounded-lg hover:bg-[#463272]  mt-4"
              type="submit"
            >
              <a href="/" className="text-[16px]">
                Login
              </a>
            </button>
            <div className="text-center mt-2.5">
              Don't have an account?{" "}
              <a href="/signup" className="text-[#7F56D9] hover:underline">
                Sign Up
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
