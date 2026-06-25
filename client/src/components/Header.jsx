import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = ({ title, subtitle }) => {
  const { user } = useAuth();

  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between p-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{title}</h1>
          {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800">
              Welcome back!
            </p>
            <p className="text-xs text-gray-600">{user?.username || 'Admin'}</p>
          </div>
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {user?.username?.charAt(0).toUpperCase() || 'A'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
