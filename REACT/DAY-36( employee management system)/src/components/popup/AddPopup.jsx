import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeEmployeePopup } from "../../redux/features/popup/popup.slice";
import { postEmployee, updateEmployee } from "../../redux/thunk/employee.thunk";

const AddPopup = () => {
  const dispatch = useDispatch();

  // 1. Redux se edit wala data nikalo
  const employeePopup = useSelector((state) => state.popup.employeePopup);
  const isEdit = Boolean(employeePopup?.id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profileUrl: "",
    bio: "",
    highlight: false,
  });

  // 2. Jab popup edit mode mein khule toh purana data formData mein daalo
  useEffect(() => {
    if (isEdit) {
      setFormData(employeePopup);
    }
  }, [employeePopup, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 3. Edit hai toh updateEmployee, warna postEmployee
  const handleSubmit = async () => {
    if (isEdit) {
      await dispatch(updateEmployee(formData));
    } else {
      await dispatch(postEmployee(formData));
    }
    dispatch(closeEmployeePopup());
  };

  return (
    <div
      onClick={() => dispatch(closeEmployeePopup())}
      className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex justify-center items-center p-4"
    >
      <fieldset
        onClick={(e) => e.stopPropagation()}
        className="fieldset bg-base-200 border-base-300 rounded-box w-full max-w-md border p-6 relative shadow-2xl space-y-1"
      >
        <h1 className="text-xl sm:text-2xl font-semibold capitalize text-center mb-4">
          {isEdit ? "edit employee" : "add employee"}
        </h1>

        <button
          type="button"
          onClick={() => dispatch(closeEmployeePopup())}
          className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
        >
          ✕
        </button>

        {/* 4. Har input mein value={formData.xyz} lagana zaroori hai */}
        <label className="label font-medium">Image URL</label>
        <input
          value={formData.profileUrl}
          onChange={handleChange}
          type="url"
          name="profileUrl"
          className="input input-bordered w-full"
          placeholder="https://example.com/photo.jpg"
        />

        <label className="label font-medium">Name</label>
        <input
          value={formData.name}
          onChange={handleChange}
          type="text"
          name="name"
          className="input input-bordered w-full"
          placeholder="Enter employee name"
        />

        <label className="label font-medium">Email</label>
        <input
          value={formData.email}
          onChange={handleChange}
          type="email"
          name="email"
          className="input input-bordered w-full"
          placeholder="Enter email address"
        />

        <label className="label font-medium">Description</label>
        <textarea
          value={formData.bio}
          onChange={handleChange}
          name="bio"
          className="textarea textarea-bordered w-full h-24 resize-none"
          placeholder="Enter role or bio"
        ></textarea>

        <button
          onClick={handleSubmit}
          type="button"
          className="btn btn-neutral w-full mt-4"
        >
          {isEdit ? "Update Employee" : "Save Employee"}
        </button>
      </fieldset>
    </div>
  );
};

export default AddPopup;