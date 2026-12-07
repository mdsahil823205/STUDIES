import React from "react";
import Layout from "../Layout/Layout";
import { useDispatch } from "react-redux";
import { openEmployeePopup } from "../../redux/features/popup/popup.slice";

const Navbar = () => {
  const dispatch = useDispatch()
  return (
    <div className="bg-[#ce681a] shadow-sm sticky top-0 z-50">
      <Layout>
        <div className="navbar px-0">
          <div className="navbar-start">
            <a className="btn btn-ghost text-xl capitalize px-0">
              Employee Management
            </a>
          </div>

          <div className="navbar-end gap-2">

            {/* Add Button */}
            <button
              onClick={() => dispatch(openEmployeePopup())}
              className="btn btn-ghost btn-circle" aria-label="Add Employee">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>

            {/* highlight Button */}
            <button className="btn btn-square btn-ghost">
              <svg
                aria-label="Favorite"
                className="size-[1.2em]"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                </g>
              </svg>
            </button>
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default Navbar;