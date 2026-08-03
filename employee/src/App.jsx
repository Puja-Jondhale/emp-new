import {useEffect, useState } from "react";
import LoginRegistration from "./components/LoginRegistration";
import Registration from "./components/Registration";
import "./app.css";
function App() {

  const [showRegistration, setShowRegistration] = useState(false);

  return (
    <>
      {
        showRegistration ? (
          <Registration />
        ) : (
          <LoginRegistration
            onRegisterSuccess={() => setShowRegistration(true)}
          />
        )
      }
    </>
  );
}
export default App;
/* export default function App(){
  const [employee,setEmployee]=useState([]);
  useEffect(()=>{
    getEmployee();
  },[])

  async function getEmployee() {
    const url="http:// 10.167.7.154:8080/employee/getAllEmployee";
    let response = await fetch(url);
    response = await response.json()
    setEmployee(response.employee)
  }
console.log(employee);
return(

  <div>
    <h1>Employee</h1>
    {employee && employee.map((employee)=>(
      <ul>
        <li>{employee.emailId}</li>
        <li>{employee.empname}</li>
        <li>{employee.employeeType}</li>
        <li>{employee.mobilenumber}</li>
        <li>{employee.emailId}</li>
        <li>{employee.empaddress}</li>

      </ul>
    ))}
    <table border="1" width="100%">
    <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Address</th>
        </tr>
    </thead>

    <tbody>

        {employees.map((emp) => (

            <tr key={emp.empId}>

                <td>{emp.empId}</td>
                <td>{emp.empname}</td>
                <td>{emp.employeeType}</td>
                <td>{emp.mobilenumber}</td>
                <td>{emp.emailId}</td>
                <td>{emp.empaddress}</td>

            </tr>

        ))}

    </tbody>

</table>

  </div>)
};
 */

