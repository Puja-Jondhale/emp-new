import React, { useState } from "react";
import "./Registration.css";
import { insertEmployee, updateEmployee, deleteEmployee, getEmployee, listEmployees } from "../services/EmployeeServices";

const Registration = ({ onAllEmployeeSuccess }) => {

  const [empId, setEmpId] = useState("");
  const [empname, setEmpname] = useState("");
  const [date, setDate] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  const [emailId, setEmailId] = useState(user.emailId);
  const [mobilenumber, setMobilenumber] = useState(user.mobilenumber);
  const [empaddress, setEmpaddress] = useState("");

  const [employee, setEmployee] = useState([]);
  const [showTable, setShowTable] = useState(false);

  const handleInsert = async () => {
    try {
      const employee = { empId, empname, date, employeeType, mobilenumber, emailId, empaddress };
      await insertEmployee(employee);
      alert("Employee Inserted Successfully");
      //clearForm();
      if (showTable) handleAllEmployee();
    } catch (error) {
      console.error(error);
      alert("Failed to insert employee.");
    }
  };

  const handleUpdate = async () => {
    try {
      const employee = { empId, empname, date, employeeType, mobilenumber, emailId, empaddress };
      await updateEmployee(employee);
      alert("Employee Updated Successfully");
      if (showTable) handleAllEmployee();
    } catch (error) {
      console.error(error);
      alert("Failed to update employee.");
    }
  };

  const handleDelete = async () => {
    if (!empId) {
      alert("Please provide an Employee ID to delete.");
      return;
    }
    try {
      await deleteEmployee(empId);
      alert("Employee Deleted Successfully");
      clearForm();
      if (showTable) handleAllEmployee();
    } catch (error) {
      console.error(error);
      alert("Failed to delete employee.");
    }
  };

  const handleSearch = async () => {
    if (!empId) {
      alert("Please enter Employee ID to search.");
      return;
    }
    try {
      const response = await getEmployee(empId);
      const emp = response.data;
      if (emp) {
        setEmpname(emp.empname || "");
        setEmployeeType(emp.employeeType || "");
        setDate(emp.date || "");
        setMobilenumber(emp.mobilenumber || "");
        setEmailId(emp.emailId || "");
        setEmpaddress(emp.empaddress || "");
        alert("Employee Search Successfully");
      } else {
        alert("Employee not found.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to find employee.");
    }
  };

  const handleAllEmployee = async () => {
    try {
      const response = await listEmployees();

      console.log("API Response:", response.data);

      setEmployee(response.data.result);

      if (onAllEmployeeSuccess) {
        onAllEmployeeSuccess(response.data);
      }

      alert("Employee list loaded successfully.");

    } catch (error) {
      console.error(error);
      alert("Failed to fetch employees.");
    }
  };

  const clearForm = () => {
    setEmpId("");
    setEmpname("");
    setEmployeeType("");
    setDate("");
    setMobilenumber("");
    setEmailId("");
    setEmpaddress("");
  };

  return (
    <div className="registration-page">
      <div className="registration-card">
        <div className="card-header">
          <h2>Employee Manager</h2>
          <p>Manage Employee Information</p>
        </div>

        <div className="card-body">
          <div className="form-section">
            <div className="input-group">
              <label>Employee ID</label>
              <input
                type="text"
                placeholder="EMP001"
                value={empId}
                onChange={(e) => setEmpId(e.target.value)}
              />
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
                value={empname}
                onChange={(e) => setEmpname(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Employee Type</label>
              <select value={employeeType} onChange={(e) => setEmployeeType(e.target.value)}>
                <option value="">Select Type</option>
                <option value="Developer">Developer</option>
                <option value="Marketing">Marketing</option>
                <option value="Retail">Retail</option>
                <option value="Wholesale">Wholesale</option>
              </select>
            </div>

            <div className="input-group">
              <label>Mobile Number</label>
              <input
                type="text"
                placeholder="9876543210"
                value={mobilenumber}
                onChange={(e) => setMobilenumber(e.target.value)}
              />
            </div>

            <div className="input-group full">
              <label>Email ID</label>
              <input
                type="email"
                placeholder="Enter Email ID"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
              />
            </div>

            <div className="input-group full">
              <label>Employee Address</label>
              <textarea
                rows="4"
                placeholder="Enter Address"
                value={empaddress}
                onChange={(e) => setEmpaddress(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="action-section">
            <div className="search-box">
              <label>Search Employee</label>
              <input
                type="text"
                placeholder="Employee ID"
                value={empId}
                onChange={(e) => setEmpId(e.target.value)}
              />
              <button className="btn search" onClick={handleSearch}>
                Search
              </button>
            </div>

            <button className="btn insert" onClick={handleInsert}>
              Save
            </button>
            <button className="btn update" onClick={handleUpdate}>
              Update
            </button>
            <button className="btn reset" onClick={handleAllEmployee}>
              All Employee
            </button>
            <button className="btn delete" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>

       

        {showTable && (
          <div className="table-section">
            <h3>Employee List</h3>
            <table border="1" width="100%">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Mobile</th>
                  <th>EmailId</th>
                  <th>Address</th>
                  <th>UserName</th>
                  <th>Password</th>

                </tr>
              </thead>
              <tbody>

                {employees.map((emp) => (
                  <tr key={emp.empId}>
                    <td>{emp.empId}</td>
                    <td>{emp.empname}</td>
                    <td>{emp.employeeType}</td>
                    <td>{emp.date}</td>
                    <td>{emp.mobilenumber}</td>
                    <td>{emp.emailId}</td>
                    <td>{emp.empaddress}</td>
                    <td>{emp.username}</td>
                    <td>{emp.password}</td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default Registration;