import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function SignUp({setLogin}) {
  const [signUpForm, setSignUpForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [showHide, setShowHide] = useState(false);
  const API_URL = import.meta.env.VITE_REACT_APP_API_URL;

  useEffect(() => {
    if(localStorage.getItem('login')){
      navigate('/')
    }
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignUpForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log("signup", signUpForm)
    try{
        const res = await axios.post(`${API_URL}/signup`, signUpForm);
        if(res.data.success){
            console.log("signup", res.data);
            document.cookie=`token=${res.data.token}`
            localStorage.setItem('login', signUpForm.email)
            setLogin(true)
            alert(res.data.msg)
            navigate("/")
        }else{
          alert(res.data.msg)
        }
    } catch (err){
        console.log("Error:", err.response?.data || err.message);
        alert(err.response.data.msg || "Try after sometime")
    }
  };

  return (
    <>
      <div className="max-w-xl mt-16 m-auto p-8 bg-white shadow-lg rounded-2xl">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="flex justify-center">
            <h1 className="text-3xl font-bold">SignUp Form</h1>
          </div>

          <div>
            <label className="block mb-1 font-medium">Name:</label>
            <input
              className="w-full rounded-lg border focus:ring-2 py-2 px-4 outline-none focus:ring-blue-2"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={signUpForm.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email:</label>
            <input
              className="w-full rounded-lg border focus:ring-2 py-2 px-4 outline-none focus:ring-blue-2"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={signUpForm.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Password:</label>
            <div className="relative">
              <input
                className="w-full rounded-lg border focus:ring-2 py-2 px-4 pr-16 outline-none focus:ring-blue-500"
                name="password"
                type={showHide ? "text" : "password"}
                placeholder="Enter your password"
                value={signUpForm.password}
                onChange={handleChange}
              />

              <button
                type="button"
                onClick={() => setShowHide(!showHide)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                {showHide ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 font-medium py-3 px-6 rounded-lg text-white">
              SignUp
            </button>
          </div>
          <div>
            <p className="text-center text-gray-600 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

export default SignUp;
