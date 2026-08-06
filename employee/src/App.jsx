import { useState } from "react";
import LoginRegistration from "./components/LoginRegistration";
import Registration from "./components/Registration";
import Employee from "./components/Employee";

function App() {
  const [page, setPage] = useState("login");
  const [employees, setEmployees] = useState([]);

  return (
    <>
      {page === "login" && (
        <LoginRegistration
          onRegisterSuccess={() => setPage("registration")}
        />
      )}

      {page === "registration" && (
        <Registration
          onAllEmployeeSuccess={(data) => {
            console.log("App Data :", data);
            setEmployees(data.result);
            setPage("employee");
          }}
        />
      )}

      {page === "employee" && (
        <Employee
          employees={employees}
          goBack={() => setPage("registration")}
        />
      )}
    </>
  );
}

export default App;