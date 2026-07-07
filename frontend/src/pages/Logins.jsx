import React, { useState } from 'react';
import api from "../api/api";
import { useNavigate } from 'react-router-dom';

function Logins() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert(res.data.message);
      navigate("/dashboard");
    }
    catch (err) {
      alert(err.response?.data?.message || "Login failed");
      console.log("Login Error", err);


    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center'>
      <form className='bg-white  p-6 rounded-xl shadow-96' onSubmit={handleLogin}>
        <h1 className='text-2xl font-bold mb-4'>Login</h1>
        <input type="email" name="email" placeholder='Enter your email' className='w-full border p-2 mb-3 rounded' onChange={handleChange} />
        <input type="password" name="password" placeholder='Enter your password' className='w-full border p-2 mb-3 rounded' onChange={handleChange} />
        <button className='w-full bg-black text-white py-2 rounded'>Login</button>
      </form>
    </div>
  )
}

export default Logins