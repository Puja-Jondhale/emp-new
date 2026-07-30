import React, { useState } from "react";
import "./LoginRegistration.css";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const LoginRegistration = () => {
  const [login, setLogin] = useState(true);

  return (
    <div className="loginPage">
      <div className="loginCard">

        <div className="toggleBox">
          <button
            className={login ? "activeBtn" : ""}
            onClick={() => setLogin(true)}
          >
            Log In
          </button>

          <button
            className={!login ? "activeBtn" : ""}
            onClick={() => setLogin(false)}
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
            <label>User Id</label>
            <input type="text" />
          </div>

          {!login && (
            <div className="inputGroup">
              <label>Email Id</label>
              <input type="email" />
            </div>
          )}

          <div className="inputGroup">
            <label>Enter Password</label>
            <input type="password" />
          </div>

          <div className="checkBox">

            <input type="checkbox" />

            <span>
              {login
                ? "Remember Password"
                : "I agree to the Terms & Condition"}
            </span>

          </div>

          <button className="submitBtn">
            {login ? "Log In" : "Register"}
          </button>

        </div>

      </div>
    </div>
  );
};

export default LoginRegistration;