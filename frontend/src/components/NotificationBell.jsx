import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { useSelector } from 'react-redux';
import { io } from 'socket.io-client';
import api from '../utils/api';
import { Link } from 'react-router-dom';

const socket = io('http://localhost:5000');

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      // Fetch existing notifications
      const fetchNotifications = async () => {
        try {
          const { data } = await api.get('/notifications');
          setNotifications(data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchNotifications();

      // Listen for real-time notifications
      socket.on(`notification_${user._id}`, (newNotif) => {
        setNotifications((prev) => [newNotif, ...prev]);
      });

      return () => {
        socket.off(`notification_${user._id}`);
      };
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="relative p-2 text-slate-600 hover:text-primary-600 transition-colors">
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden">
          <div className="p-4 border-b border-slate-100 font-semibold text-slate-800">
            Notifications
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="p-4 text-center text-slate-500">No new notifications</p>
            ) : (
              notifications.map((notif, idx) => (
                <div key={idx} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!notif.read ? 'bg-primary-50' : ''}`} onClick={() => markAsRead(notif._id)}>
                  <Link to={notif.link || '#'} onClick={() => setIsOpen(false)}>
                    <h4 className="font-semibold text-sm text-slate-800">{notif.title}</h4>
                    <p className="text-xs text-slate-600 mt-1">{notif.message}</p>
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
