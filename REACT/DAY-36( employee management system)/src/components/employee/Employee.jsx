import React from "react";
import Layout from "../Layout/Layout";
import { useDispatch, useSelector } from "react-redux";
import {
  openDeletePopup,
  openEmployeePopup,
} from "../../redux/features/popup/popup.slice";
import { updateEmployee } from "../../redux/thunk/employee.thunk";

const Employee = () => {
  const { employees } = useSelector((state) => state.employeeReducer);

  if (employees.length === 0) {
    return (
      <div className="text-center mt-10 text-xl capitalize">
        no employee data
      </div>
    );
  }

  return (
    <div>
      {employees.map((details, index) => (
        <EmployeeCard key={details?.id || index} details={details} />
      ))}
    </div>
  );
};

const EmployeeCard = ({ details }) => {
  const dispatch = useDispatch();

  const handleFavorite = () => {
    dispatch(
      updateEmployee({
        ...details,
        highlight: !details?.highlight,
      })
    );
  };

  return (
    <Layout>
      <ul className="list bg-[#1a1919] rounded-box shadow-md my-2">
        <li className="list-row items-center">
          <div>
            <img
              className="size-10 rounded-box object-cover"
              alt={details?.name}
              src={details?.profileUrl}
            />
          </div>
          <div>
            <div className="font-medium">{details?.name}</div>
            <div className="text-xs font-semibold opacity-60">
              {details?.email}
            </div>
          </div>
          <p className="list-col-wrap text-xs opacity-80">{details?.bio}</p>

          {/* edit button */}
          <button
            onClick={() => dispatch(openEmployeePopup(details))}
            className="btn btn-square btn-ghost"
            aria-label="Edit"
          >
            <svg
              className="size-[1.2em]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            </svg>
          </button>

          {/* delete button */}
          <button
            onClick={() => dispatch(openDeletePopup(details?.id))}
            className="btn btn-square btn-ghost text-error"
            aria-label="Delete"
          >
            <svg
              className="size-[1.2em]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </button>

          {/* favorite button */}
          <button
            onClick={handleFavorite}
            className={`btn btn-square btn-ghost ${
              details?.highlight ? "text-error" : ""
            }`}
            aria-label="Favorite"
          >
            <svg
              className="size-[1.2em]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={details?.highlight ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>
        </li>
      </ul>
    </Layout>
  );
};

export default Employee;