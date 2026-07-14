import React, { createContext, useContext, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const login = useCallback(async (username, password) => {
    try {
      const registeredUserStr = await AsyncStorage.getItem('registered_user');
      if (registeredUserStr) {
        const registeredUser = JSON.parse(registeredUserStr);
        if (
          (registeredUser.username === username || registeredUser.email === username) &&
          registeredUser.password === password
        ) {
          const nameParts = registeredUser.fullName.trim().split(/\s+/);
          const firstName = nameParts[0] || 'User';
          const lastName = nameParts.slice(1).join(' ') || '';
          const userData = {
            id: 99999, // custom dummy id for registered user
            username: registeredUser.username,
            email: registeredUser.email,
            firstName,
            lastName,
            image: `https://robohash.org/${registeredUser.username}.png`,
          };
          const dummyToken = `dummy-token-${Date.now()}`;
          await Promise.all([
            AsyncStorage.setItem('user', JSON.stringify(userData)),
            AsyncStorage.setItem('token', dummyToken),
          ]);
          setUser(userData);
          setToken(dummyToken);
          return;
        }
      }
    } catch (e) {
      // silently ignore async storage error and fall back to API
    }

    const data = await api.login(username, password);
    const userData = {
      id: data.id,
      username: data.username,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      image: data.image,
    };
    await Promise.all([
      AsyncStorage.setItem('user', JSON.stringify(userData)),
      AsyncStorage.setItem('token', data.accessToken),
    ]);
    setUser(userData);
    setToken(data.accessToken);
  }, []);

  const logout = useCallback(async () => {
    await Promise.all([
      AsyncStorage.removeItem('user'),
      AsyncStorage.removeItem('token'),
    ]);
    setUser(null);
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
