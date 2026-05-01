import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AuthenticationStatus = ({ className = '' }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // Check authentication status
    const authToken = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    const savedLanguage = localStorage.getItem('language') || 'en';
    
    setIsAuthenticated(!!authToken);
    setUser(userData ? JSON.parse(userData) : null);
    setCurrentLanguage(savedLanguage);

    // Listen for language changes
    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const handleLogin = () => {
    // Redirect to login page or open login modal
    window.location.href = '/login';
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setUser(null);
    setShowDropdown(false);
    window.location.href = '/home-landing';
  };

  const handleDashboard = () => {
    window.location.href = '/user-dashboard';
    setShowDropdown(false);
  };

  const labels = {
    en: {
      login: 'Login',
      logout: 'Logout',
      dashboard: 'My Dashboard',
      profile: 'Profile',
      settings: 'Settings'
    },
    hi: {
      login: 'लॉगिन',
      logout: 'लॉगआउट',
      dashboard: 'मेरा डैशबोर्ड',
      profile: 'प्रोफ़ाइल',
      settings: 'सेटिंग्स'
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={className}>
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogin}
          className="flex items-center space-x-2"
        >
          <Icon name="LogIn" size={16} />
          <span>{labels?.[currentLanguage]?.login}</span>
        </Button>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center space-x-3">
        {/* User Avatar */}
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center space-x-2 p-1 rounded-full hover:bg-muted transition-smooth"
        >
          <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
            <Icon name="User" size={16} color="white" />
          </div>
          <Icon name="ChevronDown" size={12} className="text-muted-foreground" />
        </button>

        {/* Session Status Indicator */}
        <div className="hidden sm:flex items-center space-x-1">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
          <span className="text-xs text-muted-foreground">Active</span>
        </div>
      </div>
      {/* Dropdown Menu */}
      {showDropdown && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-md shadow-soft-lg z-50">
          <div className="py-1">
            {user && (
              <div className="px-4 py-2 border-b border-border">
                <p className="text-sm font-medium text-foreground">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user?.email || 'user@example.com'}
                </p>
              </div>
            )}
            
            <button
              onClick={handleDashboard}
              className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
            >
              <Icon name="LayoutDashboard" size={16} />
              <span>{labels?.[currentLanguage]?.dashboard}</span>
            </button>
            
            <button
              className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
            >
              <Icon name="User" size={16} />
              <span>{labels?.[currentLanguage]?.profile}</span>
            </button>
            
            <button
              className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
            >
              <Icon name="Settings" size={16} />
              <span>{labels?.[currentLanguage]?.settings}</span>
            </button>
            
            <div className="border-t border-border mt-1 pt-1">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-smooth"
              >
                <Icon name="LogOut" size={16} />
                <span>{labels?.[currentLanguage]?.logout}</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
};

export default AuthenticationStatus;