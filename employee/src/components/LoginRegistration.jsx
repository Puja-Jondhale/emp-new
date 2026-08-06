import React, { useState } from "react";
import "./LoginRegistration.css";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { login as loginApi, register as registerApi,} from "../services/EmployeeServices";

const LoginRegistration = ({ onRegisterSuccess }) => {
  const [login, setLogin] = useState(true);

  const [userName, setUserName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [mobilenumber, setMobilenumber] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

    const handleSubmit = async () => {
  let newErrors = {};

  if (login) {
    // Login Validation
    if (!userName.trim()) {
      newErrors.userName = "User Name is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const credentials = {
        userName,
        password,
      };

      const response = await loginApi(credentials);

      if (response.status === 200) {
        alert("Login Successfully");
        onRegisterSuccess(response.data);
      }
    } catch (error) {
      console.error(error);

      setErrors({
        userName: "Invalid User Name or Password",
      });
    }

  } else {
    // Register Validation
    if (!userName.trim()) {
      newErrors.userName = "User Name is required";
    }

    if (!emailId.trim()) {
      newErrors.emailId = "Email Id is required";
    }

    if (!mobilenumber.trim()) {
      newErrors.mobilenumber = "Mobile Number is required";
    } else if (!/^[0-9]{10}$/.test(mobilenumber)) {
      newErrors.mobilenumber = "Enter valid Mobile Number";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const employee = {
        userName,
        emailId,
        mobilenumber,
        password,
      };

      const response = await registerApi(employee);

      if (response.status === 200 || response.status === 201) {
        alert("Register Successfully");

        setUserName("");
        setEmailId("");
        setMobilenumber("");
        setPassword("");
        setErrors({});

        // Switch to Login page
        setLogin(true);
      }
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data);
      } else {
        alert("Registration Failed");
      }
    }
  }
};

  return (
    <div className="loginPage">
      <div className="loginCard">
        <div className="toggleBox">
          <button
            className={login ? "activeBtn" : ""}
            onClick={() => {
              setLogin(true);
              setErrors({});
            }}
          >
            Log In
          </button>

          <button
            className={!login ? "activeBtn" : ""}
            onClick={() => {
              setLogin(false);
              setErrors({});
            }}
          >
            Register
          </button>
        </div>

        <div className="socialIcons">
          <div className="icon facebook">
            <FaFacebookF />
          </div>

          <div className="icon twitter">
            <FaTwitter />
          </div>

          <div className="icon google">
            <FcGoogle />
          </div>
        </div>

        <div className="formBox">
          <div className="inputGroup">
            <div className="labelRow">
              <label>User Name</label>
              <span className="errorText">{errors.userName}</span>
            </div>

            <input
              type="text"
              value={userName}
              onChange={(e) => {
                setUserName(e.target.value);
                setErrors({ ...errors, userName: "" });
              }}
            />
          </div>

          {!login && (
            <>
              <div className="inputGroup">
                <div className="labelRow">
                  <label>Email Id</label>
                  <span className="errorText">{errors.emailId}</span>
                </div>

                <input
                  type="email"
                  value={emailId}
                  onChange={(e) => {
                    setEmailId(e.target.value);
                    setErrors({ ...errors, emailId: "" });
                  }}
                />
              </div>

              <div className="inputGroup">
                <div className="labelRow">
                  <label>Mobile Number</label>
                  <span className="errorText">{errors.mobilenumber}</span>
                </div>

                <input
                  type="text"
                  value={mobilenumber}
                  onChange={(e) => {
                    setMobilenumber(e.target.value);
                    setErrors({
                      ...errors,
                      mobilenumber: "",
                    });
                  }}
                />
              </div>
            </>
          )}

          <div className="inputGroup">
            <div className="labelRow">
              <label>Password</label>
              <span className="errorText">{errors.password}</span>
            </div>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({ ...errors, password: "" });
              }}
            />
          </div>

          <div className="checkBox">
            <input type="checkbox" />

            <span>
              {login
                ? "Remember Password"
                : "I agree to Terms & Conditions"}
            </span>
          </div>

          <button className="submitBtn" onClick={handleSubmit}>
            {login ? "Log In" : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginRegistration;