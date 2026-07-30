import React from "react";
import "./Registration.css";

const Registration = () => {
  return (
    <div className="registration-page">
      <div className="registration-box">

        <div className="left-section">

          <fieldset>
            <legend>Employee Details</legend>

            <div className="row">
              <label>Employee ID :</label>
              <input type="text" className="small-input" />

              <label className="date-label">Date :</label>
              <input
                type="text"
                className="small-input"
                placeholder="mm / dd / yyyy"
              />
            </div>

            <div className="row">
              <label>Employee Name :</label>
              <input type="text" className="large-input" />
            </div>

            <div className="row">
              <label>Employee Type :</label>
              <select className="medium-input">
                <option>Select</option>
                <option>Retail</option>
                <option>Wholesale</option>
                <option>Developer</option>
                <option>Marketing</option>

              </select>
            </div>

            <div className="row">
              <label>Employee Address :</label>
              <input type="text" className="large-input" />
            </div>

            <div className="row">
              <label>Mobile No.:</label>
              <input type="text" className="medium-input" />
            </div>

          </fieldset>

        </div>

        <div className="right-section">

          <h4> Employee ID</h4>

          <input type="text" className="search-input" />

          <button className="btn search">Search</button>

          <button className="btn register">Insert</button>

          <button className="btn update">Update</button>

          <button className="btn reset">Reset</button>

          <button className="btn close">Delete</button>

        </div>

      </div>
    </div>
  );
};

export default Registration;