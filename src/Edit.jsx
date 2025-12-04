import Axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EditUser = () => {
  const navigate = useNavigate();

  const [id] = useState(() => localStorage.getItem('id'));
  const [name, setName] = useState(() => localStorage.getItem('name') || '');
  const [age, setAge] = useState(() => localStorage.getItem('age') || '');
  const [email, setEmail] = useState(() => localStorage.getItem('email') || '');

  useEffect(() => {
    console.log('id in effect:', id);
    if (!id) {
      navigate('/');
    }
  }, [id, navigate]);


  const handleUpdate = (e) => {
    e.preventDefault();

    Axios.put(
      `https://692ebdf291e00bafccd5187a.mockapi.io/crud/${id}`,
      { p_name: name, p_age: age, p_email: email }
    ).then(() => {
      localStorage.clear();
      navigate('/');
    });
  };


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="relative w-full max-w-xl mt-10">

        {/* Green Back Button */}
        <button
          onClick={() => navigate('/')}
          className="
            absolute -top-12 -left-10
            w-28 h-28 flex items-center justify-center
            rounded-full
            bg-white text-green-700 border-4 border-green-600
            shadow-lg transition-all duration-300
            hover:bg-green-600 hover:text-white hover:border-white hover:shadow-2xl
          "
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            strokeWidth='3'
            stroke='currentColor'
            className='w-14 h-14'
          >
            <path strokeLinecap='round' strokeLinejoin='round' d='M15 19l-7-7 7-7' />
          </svg>
        </button>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-green-200">

          {/* Heading */}
          <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
            Update User
          </h1>

          <form onSubmit={handleUpdate} className="space-y-5">

            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                  w-full rounded-md border border-green-300 
                  px-3 py-2 text-sm bg-gray-50 text-gray-800
                  focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500
                "
                required
              />
            </div>

            {/* Age */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="
                  w-full rounded-md border border-green-300 
                  px-3 py-2 text-sm bg-gray-50 text-gray-800
                  focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500
                "
                required
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full rounded-md border border-green-300 
                  px-3 py-2 text-sm bg-gray-50 text-gray-800
                  focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500
                "
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="
                mt-4 w-full py-3 rounded-xl text-base font-semibold
                bg-linear-to-r from-green-500 to-green-600
                text-white
                hover:from-green-600 hover:to-green-700
                shadow-md hover:shadow-xl
                focus:ring-2 focus:ring-green-500
              "
            >
              Save Changes
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default EditUser;
