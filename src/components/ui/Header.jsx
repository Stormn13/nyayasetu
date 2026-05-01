import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import LanguageToggle from './LanguageToggle';
import AuthenticationStatus from './AuthenticationStatus';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
    
    // Check authentication status
    const authToken = localStorage.getItem('authToken');
    setIsAuthenticated(!!authToken);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language || (localStorage.getItem('language') || 'en'));
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const navigationItems = [
    {
      label: { en: 'Home', hi: 'होम' },
      path: '/home-landing',
      icon: 'Home'
    },
    {
      label: { en: 'Get Legal Help', hi: 'कानूनी सहायता' },
      path: '/legal-intake-chatbot',
      icon: 'MessageSquare'
    },
    {
      label: { en: 'Create Documents', hi: 'दस्तावेज़ बनाएं' },
      path: '/legal-draft-generator',
      icon: 'FileText'
    },
    {
      label: { en: 'Find Lawyers', hi: 'वकील खोजें' },
      path: '/lawyer-directory',
      icon: 'Users'
    },
    {
      label: { en: 'My Dashboard', hi: 'मेरा डैशबोर्ड' },
      path: '/user-dashboard',
      icon: 'LayoutDashboard'
    }
  ];

  const handleLanguageToggle = () => {
    const newLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    setCurrentLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
    window.location.href = '/home-landing';
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: logo */}
          <div className="flex-1 flex items-center justify-center lg:justify-start">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Icon name="Scale" size={18} color="white" />
              </div>
              <div className="font-heading">
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-foreground">NyaySetu</span>
                  <span className="text-sm text-muted-foreground -mt-1">न्यायसेतु</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: navigation items (hidden on small screens) */}
          <nav className="hidden lg:flex flex-1 items-center justify-center">
            <ul className="flex items-center space-x-6">
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => { window.location.href = item.path; }}
                    className={`text-sm font-medium transition-colors ${isActivePath(item.path) ? 'text-primary' : 'text-muted-foreground'} hover:text-primary`}
                    title={item.label?.[currentLanguage]}
                  >
                    {item.label?.[currentLanguage]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: language toggle and auth status */}
          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <AuthenticationStatus />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;