import React from "react";
import "./Registration.css";

const Registration = () => {

  const handleInsert = () => {
    alert("Employee Inserted Successfully");
  };

  const handleUpdate = () => {
    alert("Employee Updated Successfully");
  };

  const handleDelete = () => {
    alert("Employee Deleted Successfully");
  };

  const handleSearch = () => {
    alert("Employee Search Successfully");
  };

  const handleAllEmployee = () => {
    alert("All Employee List Opened Successfully");
  };

  return (
    <div className="registration-page">

      <div className="registration-card">

        <div className="card-header">
          <h2>Employee </h2>
          <p>Manage Employee Information</p>
        </div>

        <div className="card-body">

          <div className="form-section">

            <div className="input-group">
              <label>Employee ID</label>
              <input type="text" placeholder="EMP001" />
            </div>

            <div className="input-group">
              <label>Date</label>
              <input type="date" />
            </div>

            <div className="input-group full">
              <label>Employee Name</label>
              <input
                type="text"
                placeholder="Enter Employee Name"
              />
            </div>

            <div className="input-group">
              <label>Employee Type</label>

              <select>
                <option>Select Type</option>
                <option>Developer</option>
                <option>Marketing</option>
                <option>Retail</option>
                <option>Wholesale</option>
              </select>
            </div>

            <div className="input-group">
              <label>Mobile Number</label>
              <input
                type="text"
                placeholder="9876543210"
              />
            </div>

            {/* New Email Field */}

            <div className="input-group full">
              <label>Email ID</label>
              <input
                type="email"
                placeholder="Enter Email ID"
              />
            </div>

            <div className="input-group full">
              <label>Employee Address</label>

              <textarea
                rows="4"
                placeholder="Enter Address"
              ></textarea>
            </div>

          </div>

          <div className="action-section">

            <div className="search-box">

              <label>Search Employee</label>

              <input
                type="text"
                placeholder="Employee ID"
              />

              <button
                className="btn search"
                onClick={handleSearch}
              >
                Search
              </button>

            </div>

            <button
              className="btn insert"
              onClick={handleInsert}
            >
              Save
            </button>

            <button
              className="btn update"
              onClick={handleUpdate}
            >
              Update
            </button>

            <button
              className="btn reset"
              onClick={handleAllEmployee}
            >
              All Employee
            </button>

            <button
              className="btn delete"
              onClick={handleDelete}
            >
              Delete
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Registration;