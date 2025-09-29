import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import socialImage from "../../assets/socialImage.png";

const Authentication = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin((prev) => !prev);
  };

  return (
    <div className="flex h-screen font-sans bg-[#0A1124]">
      <div className="w-7/12 h-full overflow-hidden">
        <img
          src={socialImage}
          alt="Visual"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-5/12 flex flex-col items-center justify-center bg-[#0A1124] px-4">
        {isLogin ? <Login /> : <Register />}

        <div className="mt-4 text-sm text-gray-400">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <button
                className="text-blue-400 hover:underline"
                onClick={toggleForm}
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                className="text-blue-400 hover:underline"
                onClick={toggleForm}
              >
                Log In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Authentication;
