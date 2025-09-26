import React from "react";
import { SignIn } from "@clerk/clerk-react";
import { SpaceIcon, Star } from "lucide-react";

const Login = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-green">
      <div className="w-[80%] h-[80%] flex flex-col gap-23">
        <div className="flex items-center gap-3">
          <img className="w-11" src="/up.svg" alt="" />
          <h1 className="font-bold text-3xl text-purple-700">PingUp</h1>
        </div>

        <div className=" w-[100%] flex items-center">
          <div className=" w-[60%] flex flex-col justify-between ">
            <div className="flex flex-col gap-6">
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  <img
                    src="https://i.pravatar.cc/40?img=1"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <img
                    src="https://i.pravatar.cc/40?img=2"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <img
                    src="https://i.pravatar.cc/40?img=3"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex">
                    {Array(5)
                      .fill("⭐")
                      .map((star, id) => {
                        return (
                          <div key={id}>
                            <span>{star}</span>
                          </div>
                        );
                      })}
                  </div>
                  <span className="text-gray-600">Used by 12k+ developers</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                More than just friends <br /> truly connect
              </h1>

              {/* Subheading */}
              <p className="text-gray-600 text-lg">
                Connect with global community on pingup.
              </p>
            </div>
          </div>

          <div className=" flex items-center justify-center">
            <SignIn />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
