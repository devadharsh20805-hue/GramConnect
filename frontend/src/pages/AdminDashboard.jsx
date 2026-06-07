import React, { useState } from 'react';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Dummy login
    if (username === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm">
          <h1 className="text-2xl font-bold text-green-700 mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
                required
              />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
        <h2 className="font-semibold text-lg mb-2">Manage Workers</h2>
        <p className="text-sm text-gray-500 mb-4">Add, edit, or remove workers from the directory.</p>
        <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium">View Workers</button>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
        <h2 className="font-semibold text-lg mb-2">Manage Categories</h2>
        <p className="text-sm text-gray-500 mb-4">Update service categories and icons.</p>
        <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium">View Categories</button>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h2 className="font-semibold text-lg mb-2">Announcements</h2>
        <p className="text-sm text-gray-500 mb-4">Post new announcements for the panchayat.</p>
        <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium">Manage</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
