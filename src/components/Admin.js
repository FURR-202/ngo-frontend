
import css from "./Admin.module.css";
import { IoMdEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";
import { PiWarningCircleFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import {useState } from "react";

import axios from "axios";
const Admin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState({
    password: false,
    confirmPassword: false,
  });
  const validateName = (name) => name.trim() !== "";
  const validateEmail = (value) => value.includes("@");
  const validatePassword = (value) => value.trim() !== "";
  const validateConfirmPassword = (value) => value === formData.password;
  const HandleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const HandleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({
      ...prev,
      [name]:
        name === "name"
          ? !validateName(value)
          : name === "email"
          ? !validateEmail(value)
          : name === "password"
          ? !validatePassword(value)
          : !validateConfirmPassword(value),
    }));
  };
  const HandlePasswordVisibility = (field) => {
    setIsPasswordVisible((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      name: !validateName(formData.name),
      email: !validateEmail(formData.email),
      password: !validatePassword(formData.password),
      confirmPassword: !validateConfirmPassword(formData.confirmPassword),
    };
    setErrors(newErrors);
    if(!errors.name && !errors.email && !errors.password && !errors.confirmPassword){
       try {
      const response = await axios.post("https://ngo-backend-2-ffxd.onrender.com/api/admin/login", {
        password: formData.password
      });
      alert("Registered successfully");
      setTimeout(() => navigate("/admin/12345/userdata", { state: response.data }),1000);
    } catch (error) {
      console.error(error);
      alert("Error registering");
    }
    }
  };
  return (
    <div className={css.mainContent}>
    <div className={css.loginBox}>
      <div className={`${css.heading}`}>
        <h2 className="text-white">Admin-login</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          style={{ marginTop: "30px" }}
          type="text"
          className={`${css.input}`}
          name="name"
          placeholder="Enter your name"
          aria-label="username"
          onChange={HandleInput}
          onBlur={HandleBlur}
        />
        {errors.name && (
          <span className={`${css.invalidinput}`}>
            <PiWarningCircleFill /> Please enter name
          </span>
        )}
        <input
          type="email"
          className={`${css.input}`}
          name="email"
          placeholder="Enter your email"
          aria-label="email"
          onChange={HandleInput}
          onBlur={HandleBlur}
        />
        <div style={{ width: "320px", display: "inline" }}>
          {errors.email && (
            <span className={`${css.invalidinput} ${css.invalidinput2}`}>
              <PiWarningCircleFill /> Please enter valid email
            </span>
          )}
        </div>
          <div style={{display:"flex"}}>
        <input
          type={isPasswordVisible.password ? "text" : "password"}
          className={`${css.input}`}
          name="password"
          placeholder="Enter Password"
          aria-label="password"
          onChange={HandleInput}
          onBlur={HandleBlur}
        />
        <span
          onClick={() => HandlePasswordVisibility("password")}
          className={css.eyeIcon}
          aria-label={isPasswordVisible.password ? "Hide password" : "Show password"}
        >
          { isPasswordVisible.password ? <IoMdEye />: <FaEyeSlash /> }
        </span>
        </div>
        <div style={{ width: "320px", display: "inline" }}>
          {errors.password && (
            <span className={`${css.invalidinput} ${css.invalidinput2}`}>
              <PiWarningCircleFill /> Please enter valid password
            </span>
          )}
        </div>
        <div style={{display:"flex"}}>
        <input
          type={isPasswordVisible.confirmPassword ? "text" : "password"}
          className={`${css.input}`}
          name="confirmPassword"
          placeholder="Confirm Password"
          aria-label="confirmpassword"
          onChange={HandleInput}
          onBlur={HandleBlur}
        />
        <span
          onClick={()=> HandlePasswordVisibility("confirmPassword")}
          className={`${css.eyeIcon} ${css.eyeIcon2}`}
          aria-label={isPasswordVisible.confirmPassword ? "Hide confirm password" : "Show confirm password"}
        >
          { isPasswordVisible.confirmPassword? <IoMdEye />: <FaEyeSlash /> }
        </span>
        </div>
        <div style={{ width: "320px", display: "inline" }}>
          {errors.confirmPassword && (
            <span className={`${css.invalidinput} ${css.invalidinput2}`}>
              <PiWarningCircleFill /> password doesn't match
            </span>
          )}
        </div>
        <button type="submit" className={`${css.kgBtn}`}>
          SignUp
        </button>
      </form>
    </div>
    </div>
  );
};
export default Admin;
