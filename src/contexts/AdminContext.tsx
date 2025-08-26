import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AdminUser {
  userId: string;
  password: string;
}

interface AdminContextType {
  isLoggedIn: boolean;
  adminUser: AdminUser;
  login: (userId: string, password: string) => boolean;
  logout: () => void;
  updateCredentials: (userId: string, password: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUser>({ userId: 'admin', password: '123' });

  useEffect(() => {
    const savedCredentials = localStorage.getItem('adminCredentials');
    if (savedCredentials) {
      setAdminUser(JSON.parse(savedCredentials));
    }

    const loginStatus = localStorage.getItem('adminLoginStatus');
    if (loginStatus === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const login = (userId: string, password: string): boolean => {
    if (userId === adminUser.userId && password === adminUser.password) {
      setIsLoggedIn(true);
      localStorage.setItem('adminLoginStatus', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('adminLoginStatus');
  };

  const updateCredentials = (userId: string, password: string) => {
    const newCredentials = { userId, password };
    setAdminUser(newCredentials);
    localStorage.setItem('adminCredentials', JSON.stringify(newCredentials));
  };

  return (
    <AdminContext.Provider value={{ isLoggedIn, adminUser, login, logout, updateCredentials }}>
      {children}
    </AdminContext.Provider>
  );
};