import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CaseCard = ({ caseData, onViewPrediction, onDownloadPDF, onViewDocuments }) => {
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

  const getConfidenceColor = (confidence) => {
    switch (confidence?.toLowerCase()) {
      case 'high':
        return 'text-success bg-success/10 border-success/20';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'low':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'text-success bg-success/10';
      case 'in-progress':
        return 'text-primary bg-primary/10';
      case 'pending':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return currentLanguage === 'en' ? date?.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' })
      : date?.toLocaleDateString('hi-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const labels = {
    en: {
      confidence: 'Confidence',
      status: 'Status',
      created: 'Created',
      viewPrediction: 'View Prediction',
      downloadPDF: 'Download PDF',
      viewDocuments: 'View Documents',
      high: 'High',
      medium: 'Medium',
      low: 'Low',
      completed: 'Completed',
      'in-progress': 'In Progress',
      pending: 'Pending'
    },
    hi: {
      confidence: 'विश्वास',
      status: 'स्थिति',
      created: 'बनाया गया',
      viewPrediction: 'भविष्यवाणी देखें',
      downloadPDF: 'पीडीएफ डाउनलोड करें',
      viewDocuments: 'दस्तावेज़ देखें',
      high: 'उच्च',
      medium: 'मध्यम',
      low: 'निम्न',
      completed: 'पूर्ण',
      'in-progress': 'प्रगति में',
      pending: 'लंबित'
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {caseData?.title?.[currentLanguage]}
          </h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {caseData?.description?.[currentLanguage]}
          </p>
        </div>
        <div className="ml-4">
          <Icon name={caseData?.icon} size={24} className="text-primary" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getConfidenceColor(caseData?.confidence)}`}>
          {labels?.[currentLanguage]?.confidence}: {labels?.[currentLanguage]?.[caseData?.confidence?.toLowerCase()]}
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(caseData?.status)}`}>
          {labels?.[currentLanguage]?.[caseData?.status?.toLowerCase()]}
        </div>
        <div className="text-xs text-muted-foreground">
          {labels?.[currentLanguage]?.created}: {formatDate(caseData?.createdAt)}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewPrediction(caseData?.id)}
          iconName="Eye"
          iconPosition="left"
          iconSize={14}
        >
          {labels?.[currentLanguage]?.viewPrediction}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDownloadPDF(caseData?.id)}
          iconName="Download"
          iconPosition="left"
          iconSize={14}
        >
          {labels?.[currentLanguage]?.downloadPDF}
        </Button>
        {caseData?.hasDocuments && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDocuments(caseData?.id)}
            iconName="FileText"
            iconPosition="left"
            iconSize={14}
          >
            {labels?.[currentLanguage]?.viewDocuments}
          </Button>
        )}
      </div>
    </div>
  );
};

export default CaseCard;