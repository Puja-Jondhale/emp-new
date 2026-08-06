import React from "react";
import "./Employee.css";

const Employee = ({ employees }) => {
  return (
    <div className="employee-container">
      <div className="table-card">

        <h2 className="table-title">Employee List</h2>

        <p>Total Employees: {employees ? employees.length : 0}</p>

        <div className="table-responsive">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Employee Type</th>
                <th>Date</th>
                <th>Mobile</th>
                <th>Email Id</th>
                <th>Address</th>
                <th>User Name</th>
                <th>Password</th>
              </tr>
            </thead>

            <tbody>
              {employees && employees.length > 0 ? (
                employees.map((emp) => (
                  <tr key={emp.empId}>
                    <td>{emp.empId}</td>
                    <td>{emp.empname || "-"}</td>
                    <td>{emp.EmployeeType || "-"}</td>
                    <td>{emp.date || "-"}</td>
                    <td>{emp.mobilenumber || "-"}</td>
                    <td>{emp.emailId || "-"}</td>
                    <td>{emp.empaddress || "-"}</td>
                    <td>{emp.username || "-"}</td>
                    <td>{emp.password || "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No Employees Found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default Employee;