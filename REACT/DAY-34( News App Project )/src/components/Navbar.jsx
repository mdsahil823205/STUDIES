import React, { useEffect, useState } from "react";
import { useNewsContext } from "../context/NewsContext";
import api from "../api/Axios";
import { apiKey } from "../App";

const Navbar = () => {
  const [input, setinput] = useState("");
  const { setNewsData, setLoading, fetchNews } = useNewsContext();

  const handleChange = (e) => {
    setinput(e.target.value);
  };

  useEffect(() => {
    if (!input.trim()) return;

    const timer = setTimeout(async () => {
      fetchNews(input)
    }, 600);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div className="navbar bg-[#1b1b1b] shadow-sm px-3 sm:px-8 lg:px-28 gap-2 sticky top-0 z-50">
      {/* Heading / Brand */}
      <div
        onClick={() => fetchNews()}
        className="flex-1 min-w-0"
      >
        <a className="btn btn-ghost px-1.5 sm:px-4 text-base sm:text-xl whitespace-nowrap">
          Farzi <span className="text-orange-400">News</span>
        </a>
      </div>

      {/* Search Bar & Notification */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <input
          value={input}
          onChange={handleChange}
          type="text"
          placeholder="Search"
          className="input input-bordered input-sm sm:input-md w-28 sm:w-48 md:w-64"
        />

        <button className="btn btn-ghost btn-circle btn-sm sm:btn-md shrink-0">
          <div className="indicator">
            <svg
              aria-label="Notifications"
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Navbar;