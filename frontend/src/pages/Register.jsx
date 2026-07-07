import React, { useState } from 'react';
import api from "../api/api";
import { useNavigate } from 'react-router-dom';

function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/auth/register", form);
            localStorage.setItem("token", res.data.token);
            alert(res.data.message);
            navigate("/");
        }
        catch (err) {
            alert(err.response?.data?.message || "Register failed successfull");
            console.log("Register Error", err);


        }
    }
    return (

        <div className='min-h-screen flex items-center justify-center'>
            <form className='bg-white  p-6 rounded-xl shadow-96' onSubmit={handleRegister}>
                <h1 className='text-2xl font-bold mb-4'>Register</h1>
                <input type="name" name="name" placeholder='Enter your name' className='w-full border p-2 mb-3 rounded' onChange={handleChange} />
                <input type="email" name="email" placeholder='Enter your email' className='w-full border p-2 mb-3 rounded' onChange={handleChange}/>
                <input type="password" name="password" placeholder='Enter your password' className='w-full border p-2 mb-3 rounded'onChange={handleChange} />
                <button className='w-full bg-black text-white py-2 rounded'>Register</button>
            </form>

        </div>
    )
}

export default Register