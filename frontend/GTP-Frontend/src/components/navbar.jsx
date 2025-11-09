import React from "react";
import { useNavigate } from "react-router-dom";
import logo from '../images/gtp logo 5.jpeg';

export const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const username = localStorage.getItem("username") || "";

  return (
    <nav className="flex justify-between items-center px-10 py-4 z-10 bg-white/20 backdrop-blur-md border-b border-white/30 shadow-lg">
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className='h-14'/>
          <span
              onClick={() => navigate("/")}
              className="text-xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent
             cursor-pointer hover-bounce-once"
          >
  GOLD TOKENIZING PLATFORM
</span>

      </div>
      <ul className="flex gap-6 text-[#A44F4F] font-medium items-center">
        <li>
            <button
                className="px-4 py-2 bg-[#FFC700] text-[#7A2C2C] rounded-md font-bold hover:bg-[#FFB200] transition-colors"                onClick={() => navigate("/vendor-marketplace")}
            >
                Vendor MarketPlace
            </button>
        </li>
        {isLoggedIn ? (
          <>
            <li>
              <button className="px-4 py-2 bg-[#FFC700] text-[#7A2C2C] rounded-md font-bold hover:bg-[#FFB200] transition-colors" onClick={() => navigate("/p2p-marketplace")}>
                P2P MarketPlace
              </button>
            </li>
            <li>
              <button
                className="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center text-[#A44F4F] font-bold text-lg shadow"
                onClick={() => navigate("/dashboard")}
                title="Dashboard"
              >
                {username[0] || "U"}
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
                <button
                    className="px-4 py-2 bg-[#FFC700] text-[#7A2C2C] rounded-md font-bold hover:bg-[#FFB200] transition-colors"
                    onClick={() => navigate("/login")}
                >
                    Sign In
                </button>
            </li>
            <li>
                <button
                    className="px-4 py-2 bg-[#FFC700] text-[#7A2C2C] rounded-md font-bold hover:bg-[#FFB200] transition-colors"
                    onClick={() => navigate("/signup")}
                >
                    Sign Up
                </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};