import Axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CRUD = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    Axios.post(
      'https://692ebdf291e00bafccd5187a.mockapi.io/crud',
      { p_name: name, p_age: age, p_email: email }
    ).then(() => navigate('/'));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="relative w-full max-w-xl mt-10">

     
        <button
          onClick={() => navigate('/')}
          className="
            absolute -top-12 -left-10
            w-28 h-28
            flex items-center justify-center
            rounded-full
            bg-white
            border-4 border-amber-600
            text-amber-700
            shadow-lg
            transition-all duration-300
            hover:bg-amber-600 hover:text-white hover:border-white hover:shadow-2xl
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="3"
            stroke="currentColor"
            className="w-14 h-14"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          {/* Heading */}
          <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Create User
          </h1>

         
          <form onSubmit={handleSubmit} className="space-y-5">

 
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                  w-full rounded-md border border-gray-300 
                  px-3 py-2 text-sm bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Age</label>
              <input
                type="number"
                placeholder="Enter Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="
                  w-full rounded-md border border-gray-300 
                  px-3 py-2 text-sm bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full rounded-md border border-gray-300 
                  px-3 py-2 text-sm bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
                required
              />
            </div>

            <button
              type="submit"
              className="
                mt-4 w-full bg-amber-700 
                text-white py-2 rounded-md text-sm font-medium
                hover:bg-amber-800
                focus:ring-2 focus:ring-amber-500
              "
            >
              Create
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CRUD;