import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const register = (email, password, fullName) => {
    // Check if user already exists
    const existingUser = localStorage.getItem(`user_${email}`);
    if (existingUser) {
      return { success: false, message: 'Этот email уже зарегистрирован' };
    }

    const newUser = {
      id: Date.now(),
      email,
      fullName,
      password: btoa(password), // Simple encoding (not production-safe)
      createdAt: new Date().toLocaleDateString('ru-RU'),
      orders: []
    };

    localStorage.setItem(`user_${email}`, JSON.stringify(newUser));
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    setIsLoginOpen(false);
    setIsRegisterMode(false);

    return { success: true, message: 'Успешная регистрация!' };
  };

  const login = (email, password) => {
    const userData = localStorage.getItem(`user_${email}`);
    if (!userData) {
      return { success: false, message: 'Пользователь не найден' };
    }

    const user = JSON.parse(userData);
    if (user.password !== btoa(password)) {
      return { success: false, message: 'Неверный пароль' };
    }

    setUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    setIsLoginOpen(false);
    setIsRegisterMode(false);

    return { success: true, message: 'Успешный вход!' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const toggleLoginModal = () => {
    setIsLoginOpen(!isLoginOpen);
    setIsRegisterMode(false);
  };

  const toggleRegisterMode = () => {
    setIsRegisterMode(!isRegisterMode);
  };

  const closeAuthModal = () => {
    setIsLoginOpen(false);
    setIsRegisterMode(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoginOpen,
        isRegisterMode,
        register,
        login,
        logout,
        toggleLoginModal,
        toggleRegisterMode,
        closeAuthModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
