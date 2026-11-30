import React, { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

const api = axios.create({
  baseURL: "https://6b0c42584c1437f1e51507d0.mockapi.io",
  timeout: 3000,
});

const App = () => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setformData] = useState({
    name: "",
    age: "",
    city: "",
    isEdit: false,
  });

  // Fetch all users
  async function getdata() {
    try {
      const { data } = await api.get("/users");
      setUser(data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  }

  // Single Submit Handler (Create + Update dono handle karega)
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: formData.name.trim(),
      age: Number(formData.age),
      city: formData.city.trim(),
    };

    try {
      if (formData.isEdit) {
        // UPDATE (PUT)
        const { data } = await api.put(`/users/${formData.id}`, payload);
        setUser((prev) => {
          prev.map((item) => (item.id === formData.id ? data : item))
         
        }
        );
      } else {
        // CREATE (POST)
        const { data } = await api.post("/users", payload);
        setUser((prev) => [...prev, data]);
      }

      // Reset form
      setformData({ name: "", age: "", city: "", isEdit: false });
    } catch (error) {
      console.error("Operation failed:", error);
    } finally {
      setLoading(false);
    }
  }

  // Delete User
  async function handleDelete(id) {
    try {
      await api.delete(`/users/${id}`);
      setUser((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  }

  useEffect(() => {
    getdata();
  }, []);

  function handleChange(e) {
    const { value, name } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className="app-container">
      {/* Top Section: Form & Fetch Trigger */}
      <div className="top-section">
        <form onSubmit={handleSubmit} className="user-form">
          <div className="form-header">
            <h1 className="form-title">
              {formData.isEdit ? "Edit User" : "Add User"}
            </h1>
            <p className="form-subtitle">
              {formData.isEdit
                ? "Update existing user details"
                : "Enter details to create a new record"}
            </p>
          </div>

          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter name"
            className="form-input"
          />
          <input
            type="number"
            name="age"
            required
            min="1"
            max="120"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter age"
            className="form-input"
          />
          <input
            type="text"
            name="city"
            required
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
            className="form-input"
          />

          <button type="submit" disabled={loading} className="submit-btn">
            {loading
              ? formData.isEdit
                ? "Updating..."
                : "Posting..."
              : formData.isEdit
                ? "Update Data"
                : "Post Data"}
          </button>
        </form>

        <button onClick={getdata} className="refresh-btn">
          Refresh Users
        </button>
      </div>

      {/* Bottom Section: User Cards Grid */}
      <div className="bottom-section">
        {user.length === 0 ? (
          <div className="empty-state">no data</div>
        ) : (
          <div className="cards-grid">
            {user.map((userDetail) => (
              <div key={userDetail.id} className="user-card">
                {/* Top Right Action Buttons */}
                <div className="card-actions">
                  <button
                    onClick={() => {
                      setformData({ ...userDetail, isEdit: true });
                    }}
                    type="button"
                    className="btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(userDetail.id)}
                    type="button"
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </div>

                {/* Avatar Initial */}
                <div className="avatar">
                  {userDetail.name ? userDetail.name.charAt(0) : "U"}
                </div>

                <h2 className="user-name">{userDetail.name}</h2>

                <div className="user-meta">
                  <span className="badge-city">{userDetail.city}</span>
                  {userDetail.age && (
                    <span className="badge-age">{userDetail.age} yrs</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;