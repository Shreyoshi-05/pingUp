import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { menu } from "./MenuItems";
import { Home, MessageCircle, Users, Search, User, Plus, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useClerk, UserButton } from "@clerk/clerk-react";


const Sidebar = ({ sidebarOpen, setSideBarOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {signOut} = useClerk();

  console.log(sidebarOpen)

  return (
    <div
      className={`w-60 xl:w-72 bg-white border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-0 bottom-0 z-20 transform transition-transform duration-300 ease-in-out relative
    ${sidebarOpen ? "max-sm:translate-x-0" : "max-sm:-translate-x-full"}
  `}
    >
      <div className="w-full ">
        <div className="flex items-center">
          <img
            style={{ margin: "0.7rem" }}
            onClick={() => navigate("/")}
            className="w-13 ml-7 my-2 cursor-pointer"
            src="/up.svg"
            alt=""
          />
          <h1 className="font-bold text-2xl text-purple-700">PingUp</h1>
        </div>

        <hr className="border-l border-gray-300" />

        <div style={{ marginTop: "1rem", padding: "0 1.5rem" }}>
          {menu.map((obj, idx) => {
            const Icon = obj.icon;

            return (
              <Link
                key={idx}
                to={obj.name === "Feed" ? "/" : `/${obj.name.toLowerCase()}`}
                style={{ padding: "0.6rem 1.5rem" }}
                className={
                  (location.pathname === "/" && obj.name === "Feed") ||
                  location.pathname.replace("/", "") === obj.name.toLowerCase()
                    ? "flex gap-3 items-center bg-gradient-to-r from-purple-100 to-purple-200 text-purple-900 font-semibold rounded-xl shadow-sm transition-all duration-200"
                    : "flex gap-3 items-center text-gray-600 hover:bg-purple-50 hover:text-purple-800 hover:font-medium rounded-xl transition-all duration-200"
                }
              >
                <Icon size={20} />
                <span>{obj.name}</span>
              </Link>
            );
          })}
        </div>


        <div style={{"padding":"1rem 1.4rem"}} className="w-full px-4 py-3">
          <Link to="/create-post" style={{"padding":"0.8rem 2rem"}} className="w-full flex gap-2 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-4 shadow-md hover:scale-105 transform transition-all duration-200">
            <Plus size={17} />
            <span className="mt-1 text-sm">Create Post</span>
          </Link>
        </div>


        <div style={{"padding":"1rem"}} className="absolute bottom-0 w-full border-t border-gray-200 flex items-center justify-center gap-7">
          <div className="flex gap-2 items-center cursor-pointer">
            <UserButton />
            <div>
              <h1 className="text-[14px] font-bold">Shreayoshi Das</h1>
              <p className="text-[12px]">@siya</p>
            </div>
          </div>
          <LogOut onClick={signOut} className="text-gray-400"/>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
