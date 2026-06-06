import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../store/slices/authSlice';
import NotificationBell from './NotificationBell';
import DarkModeToggle from './DarkModeToggle';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate('/login');
  };

  return (
    <nav className="bg-surface/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-sm sticky top-0 z-50 h-16 w-full transition-colors duration-300">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto h-full">
        <div className="flex items-center gap-sm">
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">FoundAI</Link>
        </div>

        <div className="hidden md:flex items-center gap-lg">
          <Link to="/report/lost" className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-primary-fixed transition-colors">Report Lost</Link>
          <Link to="/report/found" className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-primary-fixed transition-colors">Report Found</Link>
          <Link to="/dashboard" className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-primary-fixed transition-colors">Dashboard</Link>
          {user?.role === 'admin' && (
             <Link to="/admin" className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-primary-fixed transition-colors">Admin</Link>
          )}
        </div>

        <div className="flex items-center gap-md">
          <DarkModeToggle />
          {user ? (
            <>
              <NotificationBell />
              <div className="relative group">
                <button className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden border border-primary/20">
                  {user.avatar ? (
                     <img src={user.avatar} alt="User Avatar" className="w-full h-full object-cover" />
                  ) : (
                     <span className="text-primary font-bold">{user.name.charAt(0)}</span>
                  )}
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <p className="font-semibold text-slate-800 dark:text-white truncate">{user.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                  </div>
                  <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-b-lg">
                    Log out
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="font-label-md text-label-md text-on-surface-variant dark:text-slate-300 hover:text-primary dark:hover:text-primary-fixed transition-colors">Login</Link>
              <Link to="/register" className="bg-primary hover:bg-primary-container text-white px-4 py-2 rounded-lg font-label-md transition-colors">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
