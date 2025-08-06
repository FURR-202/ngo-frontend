import css from "./VolunteerForm.module.css";
import { PiWarningCircleFill } from "react-icons/pi";
import { useState } from "react";
import { useNavigate } from 'react-router-dom'
import axios from "axios";
const VolunteerForm = ()=>{
 const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    availability: "",
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    phoneNo: false,
    availability: false,
  });
  const validateName = (name) => name.trim() !== "";
  const validateEmail = (value) => value.includes("@");
  const validatePhone = (value) => value !== "";
  const validateAvailability = (value) => value !== "";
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
          ? !validatePhone(value)
          : !validateAvailability(value),
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      name: !validateName(formData.name),
      email: !validateEmail(formData.email),
      phoneNo: !validatePhone(formData.phoneNo),
      availability: !validateAvailability(formData.availability),
    };
    setErrors(newErrors);
    if(!errors.name && !errors.email && !errors.password && !errors.confirmPassword){
       try {
      const response = await axios.post("https://ngo-backend-2-ffxd.onrender.com/api/form", {
        name: formData.name,
        email: formData.email,
        phoneNo: formData.phoneNo,
        availability: formData.availability
      });
      alert("Registered successfully");
      setTimeout(() => navigate("/home"), 1000);
    } catch (error) {
      console.error(error);
      alert("Error registering");
    }
    }
  };
  return (
    <div className={css.content}>
    <div className={css.loginBox}>
      <div className={`${css.heading}`}>
        <h2 className="text-white">Registration</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          id="name"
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
          id="email"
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
        <input
          id="phoneNo"
          type='tel'
          className={`${css.input}`}
          name="phoneNo"
          placeholder="Enter Phone number"
          aria-label="phoneNo"
          pattern="[0-9]{10}"
          onChange={HandleInput}
          onBlur={HandleBlur}
        />
        <div style={{ width: "320px", display: "inline" }}>
          {errors.phoneNo && (
            <span className={`${css.invalidinput} ${css.invalidinput2}`}>
              <PiWarningCircleFill /> Please enter your phone number
            </span>
          )}
        </div>
        <input
          id="availability"
          type="number"
          className={`${css.input}`}
          name="availability"
          placeholder="How many days you can work"
          aria-label="Availability"
          onChange={HandleInput}
          onBlur={HandleBlur}
        />
        <div style={{ width: "320px", display: "inline" }}>
          {errors.availability && (
            <span className={`${css.invalidinput} ${css.invalidinput2}`}>
              <PiWarningCircleFill /> Please enter
            </span>
          )}
        </div>
        <button type="submit" className={`${css.kgBtn}`}>
          SignUp
        </button>
      </form>
    </div>
    </div>)
    ;
}
export default VolunteerForm;
