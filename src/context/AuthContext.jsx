import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { setCookie, getCookie, removeCookie, hasCookie } from '../utils/cookie';

export const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const authCookie = getCookie('authToken');
      if (authCookie) {
        const userData = JSON.parse(decodeURIComponent(authCookie));
        setUser(userData);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Failed to parse auth cookie:', error);
      removeCookie('authToken');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setCookie('authToken', encodeURIComponent(JSON.stringify(foundUser)), 7);
      setUser(foundUser);
      setIsAuthenticated(true);
      navigate('/dashboard');
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  }, [navigate]);

  const register = useCallback((name, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'User already exists' };
    }
    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    removeCookie('authToken');
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  }, [navigate]);

  const updateUserProfile = useCallback((newData) => {
    if (!user) return { success: false, message: 'User not found' };

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);

    if (userIndex > -1) {
      const updatedUser = { ...users[userIndex], ...newData };
      users[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));

      setUser(updatedUser);
      setCookie('authToken', encodeURIComponent(JSON.stringify(updatedUser)), 7);

      return { success: true, message: 'Profile updated successfully' };
    }
    
    return { success: false, message: 'Failed to update profile' };
  }, [user]);

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};