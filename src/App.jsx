import React, { useState, useEffect } from 'react';
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { useForm } from './zustand/useForm';

const App = () => {
  const { formData, setFormdata } = useForm();
  const [form, setForm] = useState({
    username: '',
    password: '',
    rememberMe: false
  });

  useEffect(() => {
    setForm(formData);
  }, [formData]);

  const handleForm = (e) => {
    const input = e.target;
    const name = input.name;
    const value = name === 'rememberMe' ? input.checked : input.value;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.rememberMe) {
      setFormdata(form); 
    } else {
      setFormdata({
        username: '',
        password: '',
        rememberMe: false
      }, true); 
    }

  };

  return (
    <div className='h-screen bg-slate-400 flex items-center justify-center'>
      <div className='w-full max-w-md bg-white p-8 rounded-lg shadow-lg'>
        <h2 className='text-2xl font-bold mb-1'>Sign in</h2>
        <p className='text-gray-600 mb-3'>Enter your Username and Password</p>
        <form onSubmit={handleSubmit}>
          <div className='flex flex-col gap-1'>
            <label className='font-semibold text-slate-700'>UserEmail</label>
            <input
              name="username"
              type="email"
              onChange={handleForm}
              placeholder='username@mail.com'
              className='p-3 rounded-lg border border-slate-400'
              required
              value={form.username}
            />
          </div>
          <div className='flex flex-col gap-1 mt-4'>
            <label className='font-semibold text-slate-700'>Password</label>
            <input
              name="password"
              type="password"
              onChange={handleForm}
              placeholder='Enter Password...'
              className='p-3 rounded-lg border border-slate-400'
              required
              value={form.password}
            />
          </div>
          <div className='flex gap-3 mt-4 items-center'>
            <input
              name="rememberMe"
              type="checkbox"
              onChange={handleForm}
              className='w-5 h-5 accent-blue-500 rounded-md border-gray-300 focus:ring-blue-600'
              checked={form.rememberMe}
            />
            <label>Remember Me</label>
          </div>
          <button className='p-3 gap-2 w-full rounded mt-8 justify-center text-white font-medium bg-blue-500 hover:scale-105 duration-500 transition-transform hover:bg-blue-700 flex items-center'>
            <FaArrowRightFromBracket />
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
