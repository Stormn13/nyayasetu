import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivitySummary = ({ onStartNewCase, onGenerateDocument }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const recentActivity = [
    {
      id: 1,
      type: 'case_created',
      title: {
        en: 'Tenant Dispute Case Created',
        hi: 'किरायेदार विवाद मामला बनाया गया'
      },
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      icon: 'FileText',
      color: 'text-success'
    },
    {
      id: 2,
      type: 'document_generated',
      title: {
        en: 'Legal Notice Generated',
        hi: 'कानूनी नोटिस जेनरेट किया गया'
      },
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      icon: 'FileWarning',
      color: 'text-primary'
    },
    {
      id: 3,
      type: 'prediction_viewed',
      title: {
        en: 'Case Prediction Viewed',
        hi: 'मामले की भविष्यवाणी देखी गई'
      },
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      icon: 'Eye',
      color: 'text-accent'
    }
  ];

  const pendingActions = [
    {
      id: 1,
      title: {
        en: 'Complete Consumer Complaint Case',
        hi: 'उपभोक्ता शिकायत मामला पूरा करें'
      },
      description: {
        en: 'Upload supporting documents',
        hi: 'सहायक दस्तावेज़ अपलोड करें'
      },
      priority: 'high',
      icon: 'AlertCircle'
    },
    {
      id: 2,
      title: {
        en: 'Review Draft Legal Notice',
        hi: 'मसौदा कानूनी नोटिस की समीक्षा करें'
      },
      description: {
        en: 'Finalize and export document',
        hi: 'दस्तावेज़ को अंतिम रूप दें और निर्यात करें'
      },
      priority: 'medium',
      icon: 'FileEdit'
    }
  ];

  const quickStats = [
    {
      label: { en: 'Active Cases', hi: 'सक्रिय मामले' },
      value: '3',
      icon: 'Briefcase',
      color: 'text-primary'
    },
    {
      label: { en: 'Saved Drafts', hi: 'सहेजे गए मसौदे' },
      value: '7',
      icon: 'FileText',
      color: 'text-accent'
    },
    {
      label: { en: 'This Month', hi: 'इस महीने' },
      value: '12',
      icon: 'Calendar',
      color: 'text-success'
    }
  ];

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (currentLanguage === 'en') {
      if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
      if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
      return 'Just now';
    } else {
      if (days > 0) return `${days} दिन पहले`;
      if (hours > 0) return `${hours} घंटे पहले`;
      return 'अभी';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-destructive bg-destructive/10';
      case 'medium':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const labels = {
    en: {
      recentActivity: 'Recent Activity',
      pendingActions: 'Pending Actions',
      quickStats: 'Quick Stats',
      startNewCase: 'Start New Case',
      generateDocument: 'Generate Document',
      viewAll: 'View All',
      high: 'High',
      medium: 'Medium',
      low: 'Low'
    },
    hi: {
      recentActivity: 'हाल की गतिविधि',
      pendingActions: 'लंबित कार्य',
      quickStats: 'त्वरित आंकड़े',
      startNewCase: 'नया मामला शुरू करें',
      generateDocument: 'दस्तावेज़ जेनरेट करें',
      viewAll: 'सभी देखें',
      high: 'उच्च',
      medium: 'मध्यम',
      low: 'निम्न'
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          {currentLanguage === 'en' ? 'Quick Actions' : 'त्वरित कार्य'}
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            onClick={onStartNewCase}
            iconName="Plus"
            iconPosition="left"
            className="flex-1"
          >
            {labels?.[currentLanguage]?.startNewCase}
          </Button>
          <Button
            variant="outline"
            onClick={onGenerateDocument}
            iconName="FileText"
            iconPosition="left"
            className="flex-1"
          >
            {labels?.[currentLanguage]?.generateDocument}
          </Button>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {labels?.[currentLanguage]?.quickStats}
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {quickStats?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name={stat?.icon} size={20} className={stat?.color} />
              </div>
              <div className="text-2xl font-bold text-foreground">{stat?.value}</div>
              <div className="text-xs text-muted-foreground">{stat?.label?.[currentLanguage]}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            {labels?.[currentLanguage]?.recentActivity}
          </h3>
          <Button variant="ghost" size="sm">
            {labels?.[currentLanguage]?.viewAll}
          </Button>
        </div>
        <div className="space-y-3">
          {recentActivity?.map((activity) => (
            <div key={activity?.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <Icon name={activity?.icon} size={16} className={activity?.color} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {activity?.title?.[currentLanguage]}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatTimeAgo(activity?.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Pending Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {labels?.[currentLanguage]?.pendingActions}
        </h3>
        <div className="space-y-3">
          {pendingActions?.map((action) => (
            <div key={action?.id} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
              <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center mt-1">
                <Icon name={action?.icon} size={16} className="text-warning" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-foreground">
                    {action?.title?.[currentLanguage]}
                  </p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(action?.priority)}`}>
                    {labels?.[currentLanguage]?.[action?.priority]}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {action?.description?.[currentLanguage]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivitySummary;