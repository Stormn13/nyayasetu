import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionManager = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [sessionData, setSessionData] = useState({
    loginTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    lastActivity: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    timeoutWarning: false,
    timeRemaining: 30 * 60 // 30 minutes in seconds
  });
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  useEffect(() => {
    // Session timeout logic
    const timeoutInterval = setInterval(() => {
      setSessionData(prev => {
        const newTimeRemaining = prev?.timeRemaining - 1;
        
        if (newTimeRemaining <= 300 && !showTimeoutWarning) { // 5 minutes warning
          setShowTimeoutWarning(true);
        }
        
        if (newTimeRemaining <= 0) {
          handleSessionTimeout();
          return prev;
        }
        
        return {
          ...prev,
          timeRemaining: newTimeRemaining
        };
      });
    }, 1000);

    return () => clearInterval(timeoutInterval);
  }, [showTimeoutWarning]);

  const handleSessionTimeout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    window.location.href = '/home-landing';
  };

  const handleExtendSession = () => {
    setSessionData(prev => ({
      ...prev,
      timeRemaining: 30 * 60, // Reset to 30 minutes
      lastActivity: new Date()
    }));
    setShowTimeoutWarning(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    window.location.href = '/home-landing';
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const formatDateTime = (date) => {
    return currentLanguage === 'en' ? date?.toLocaleString('en-IN', { 
          day: '2-digit', 
          month: '2-digit', 
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      : date?.toLocaleString('hi-IN', { 
          day: '2-digit', 
          month: '2-digit', 
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
  };

  const labels = {
    en: {
      sessionInfo: 'Session Information',
      loginTime: 'Login Time',
      lastActivity: 'Last Activity',
      timeRemaining: 'Time Remaining',
      extendSession: 'Extend Session',
      secureLogout: 'Secure Logout',
      sessionWarning: 'Session Timeout Warning',
      warningMessage: 'Your session will expire soon. Would you like to extend it?',
      extend: 'Extend',
      logout: 'Logout',
      sessionActive: 'Session Active',
      secureConnection: 'Secure Connection'
    },
    hi: {
      sessionInfo: 'सत्र जानकारी',
      loginTime: 'लॉगिन समय',
      lastActivity: 'अंतिम गतिविधि',
      timeRemaining: 'शेष समय',
      extendSession: 'सत्र बढ़ाएं',
      secureLogout: 'सुरक्षित लॉगआउट',
      sessionWarning: 'सत्र समाप्ति चेतावनी',
      warningMessage: 'आपका सत्र जल्द ही समाप्त हो जाएगा। क्या आप इसे बढ़ाना चाहते हैं?',
      extend: 'बढ़ाएं',
      logout: 'लॉगआउट',
      sessionActive: 'सत्र सक्रिय',
      secureConnection: 'सुरक्षित कनेक्शन'
    }
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {labels?.[currentLanguage]?.sessionInfo}
        </h3>
        
        <div className="space-y-4">
          {/* Session Status */}
          <div className="flex items-center justify-between p-3 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">
                {labels?.[currentLanguage]?.sessionActive}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-success" />
              <span className="text-xs text-muted-foreground">
                {labels?.[currentLanguage]?.secureConnection}
              </span>
            </div>
          </div>

          {/* Session Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {labels?.[currentLanguage]?.loginTime}
              </label>
              <p className="text-sm text-muted-foreground">
                {formatDateTime(sessionData?.loginTime)}
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {labels?.[currentLanguage]?.lastActivity}
              </label>
              <p className="text-sm text-muted-foreground">
                {formatDateTime(sessionData?.lastActivity)}
              </p>
            </div>
          </div>

          {/* Time Remaining */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              {labels?.[currentLanguage]?.timeRemaining}
            </label>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-1000 ${
                    sessionData?.timeRemaining > 600 
                      ? 'bg-success' 
                      : sessionData?.timeRemaining > 300 
                      ? 'bg-warning' :'bg-destructive'
                  }`}
                  style={{ width: `${(sessionData?.timeRemaining / (30 * 60)) * 100}%` }}
                />
              </div>
              <span className={`text-sm font-mono ${
                sessionData?.timeRemaining > 300 ? 'text-foreground' : 'text-destructive'
              }`}>
                {formatTime(sessionData?.timeRemaining)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={handleExtendSession}
              iconName="Clock"
              iconPosition="left"
              className="flex-1"
            >
              {labels?.[currentLanguage]?.extendSession}
            </Button>
            <Button
              variant="destructive"
              onClick={handleLogout}
              iconName="LogOut"
              iconPosition="left"
              className="flex-1"
            >
              {labels?.[currentLanguage]?.secureLogout}
            </Button>
          </div>
        </div>
      </div>
      {/* Timeout Warning Modal */}
      {showTimeoutWarning && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="Clock" size={24} className="text-warning" />
              <h3 className="text-lg font-semibold text-foreground">
                {labels?.[currentLanguage]?.sessionWarning}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              {labels?.[currentLanguage]?.warningMessage}
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex-1"
              >
                {labels?.[currentLanguage]?.logout}
              </Button>
              <Button
                variant="default"
                onClick={handleExtendSession}
                className="flex-1"
              >
                {labels?.[currentLanguage]?.extend}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SessionManager;