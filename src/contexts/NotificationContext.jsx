import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from '../services/api.service';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  // Fetch notifications from backend
  useEffect(() => {
    const fetchNotifications = async () => {
      if (user) {
        try {
          const data = await apiService.getNotifications();
          setNotifications(data);
        } catch {
          setNotifications([]);
        }
      }
    };
    fetchNotifications();
  }, [user]);

  // Add notification (frontend + backend)
  const addNotification = async (message, type = 'info') => {
    if (!user) return;
    const res = await apiService.addNotification(user.id, message, type);
    setNotifications(prev => [res, ...prev]);
  };

  // Mark as read
  const markAsRead = async (id) => {
    if (!user) return;
    await apiService.markNotificationAsRead(id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
}; 