import React, { useState } from "react";
import "./LoginRegistration.css";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const LoginRegistration = ({ onRegisterSuccess }) => {
  const [login, setLogin] = useState(true);

  // Form Data
  const [userId, setUserId] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");

  // Saved Registration Data
  const [registeredUser, setRegisteredUser] = useState(null);

  // Errors
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    let newErrors = {};

    if (login) {
      // Login Validation
      if (!userId) {
        newErrors.userId = "Required";
      }

      if (!password) {
        newErrors.password = "Required";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      if (
        registeredUser &&
        registeredUser.userId === userId &&
        registeredUser.password === password
      ) {
        alert("Login Successfully");
        onRegisterSuccess();
      } else {
        setErrors({
          userId: "Invalid User Id",
          password: "Invalid Password",
        });
      }
    } else {
      // Register Validation

      if (!userId) {
        newErrors.userId = "Required";
      }

      if (!emailId) {
        newErrors.emailId = "Required";
      }

      if (!password) {
        newErrors.password = "Required";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      setRegisteredUser({
        userId,
        emailId,
        password,
      });

      alert("Register Successfully");

      // Clear Form
      setUserId("");
      setEmailId("");
      setPassword("");
      setErrors({});

      // Switch to Login
      setLogin(true);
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
          {/* USER ID */}
          <div className="inputGroup">
            <div className="labelRow">
              <label>User Id</label>
              <span className="errorText">{errors.userId}</span>
            </div>

            <input
              type="text"
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value);
                setErrors({ ...errors, userId: "" });
              }}
            />
          </div>

          {/* EMAIL */}
          {!login && (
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
          )}

          {/* PASSWORD */}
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