import Axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Read = () => {
  const [api, setApi] = useState([]);
  const [search, setSearch] = useState('');

  function getData() {
    Axios.get('https://692ebdf291e00bafccd5187a.mockapi.io/crud')
      .then((response) => setApi(response.data));
  }

  function handleDelete(id) {
    Axios.delete(`https://692ebdf291e00bafccd5187a.mockapi.io/crud/${id}`)
      .then(() => getData());
  }

  function setDataToStorage(id, name, age, email) {
    localStorage.setItem('id', id);
    localStorage.setItem('name', name);
    localStorage.setItem('age', age);
    localStorage.setItem('email', email);
  }

  useEffect(() => {
    getData();
  }, []);

  // Filtered data based on search
  const filteredUsers = api.filter((item) => {
    const q = search.toLowerCase();
    return (
      item.p_name?.toLowerCase().includes(q) ||
      item.p_email?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6 border border-green-100">

        {/* Header: title + total + create button */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">User Data</h1>
            <p className="text-sm text-gray-500">
              Manage your users: update or remove entries.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* total users badge */}
            <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-700 border border-green-200">
              Total Users: {api.length}
            </span>

            {/* create button */}
            <Link to="/create">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
                Create
              </button>
            </Link>
          </div>
        </div>

        {/* Search bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-80 rounded-lg border border-gray-300 px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Table wrapper for horizontal scroll on small screens */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-50">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="p-3 font-semibold tracking-wide text-gray-700">ID</th>
                <th className="p-3 font-semibold tracking-wide text-gray-700">Name</th>
                <th className="p-3 font-semibold tracking-wide text-gray-700">Age</th>
                <th className="p-3 font-semibold tracking-wide text-gray-700">Email</th>
                <th className="p-3 font-semibold tracking-wide text-gray-700 text-center">
                  Update
                </th>
                <th className="p-3 font-semibold tracking-wide text-gray-700 text-center">
                  Delete
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="p-6 text-center text-sm text-gray-500 italic"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((items) => (
                  <tr
                    key={items.id}
                    className={`transition-colors ${
                      items.id % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    } hover:bg-green-50`}
                  >
                    <td className="p-3 text-gray-700">{items.id}</td>
                    <td className="p-3 text-gray-800 font-medium">
                      {items.p_name}
                    </td>
                    <td className="p-3 text-gray-700">{items.p_age}</td>
                    <td className="p-3 text-gray-700">{items.p_email}</td>
                    <td className="p-3 text-gray-700 text-center">
                      <Link to="/edit">
                        <button
                          onClick={() =>
                            setDataToStorage(
                              items.id,
                              items.p_name,
                              items.p_age,
                              items.p_email
                            )
                          }
                          className="px-3 py-1 text-xs sm:text-sm border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition-colors"
                        >
                          Edit
                        </button>
                      </Link>
                    </td>
                    <td className="p-3 text-gray-700 text-center">
                      <button
                        onClick={() => {
                          if (
                            window.confirm(
                              'Are you sure you want to delete this user?'
                            )
                          ) {
                            handleDelete(items.id);
                          }
                        }}
                        className="px-3 py-1 text-xs sm:text-sm border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {/* Footer with total users */}
            <tfoot className="bg-green-50 border-t border-green-200">
              <tr>
                <td
                  colSpan="6"
                  className="p-3 text-sm font-semibold text-green-700 text-right"
                >
                  Total Users: {api.length}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Read;
