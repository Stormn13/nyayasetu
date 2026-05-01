import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DraftCard = ({ draftData, onEdit, onDuplicate, onExport, onDelete }) => {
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

  const getDocumentTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'notice':
        return 'FileWarning';
      case 'complaint':
        return 'AlertTriangle';
      case 'contract':
        return 'FileContract';
      case 'copyright':
        return 'Copyright';
      default:
        return 'FileText';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return currentLanguage === 'en' ? date?.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' })
      : date?.toLocaleDateString('hi-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const labels = {
    en: {
      lastModified: 'Last Modified',
      edit: 'Edit',
      duplicate: 'Duplicate',
      export: 'Export',
      delete: 'Delete',
      draft: 'Draft'
    },
    hi: {
      lastModified: 'अंतिम संशोधन',
      edit: 'संपादित करें',
      duplicate: 'डुप्लिकेट',
      export: 'निर्यात',
      delete: 'हटाएं',
      draft: 'मसौदा'
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={getDocumentTypeIcon(draftData?.type)} size={20} className="text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {draftData?.title?.[currentLanguage]}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">
              {draftData?.description?.[currentLanguage]}
            </p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>{labels?.[currentLanguage]?.lastModified}: {formatDate(draftData?.lastModified)}</span>
              <span className="px-2 py-1 bg-muted rounded-full">
                {labels?.[currentLanguage]?.draft}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="default"
          size="sm"
          onClick={() => onEdit(draftData?.id)}
          iconName="Edit"
          iconPosition="left"
          iconSize={14}
        >
          {labels?.[currentLanguage]?.edit}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDuplicate(draftData?.id)}
          iconName="Copy"
          iconPosition="left"
          iconSize={14}
        >
          {labels?.[currentLanguage]?.duplicate}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onExport(draftData?.id)}
          iconName="Download"
          iconPosition="left"
          iconSize={14}
        >
          {labels?.[currentLanguage]?.export}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(draftData?.id)}
          iconName="Trash2"
          iconPosition="left"
          iconSize={14}
          className="text-destructive hover:text-destructive"
        >
          {labels?.[currentLanguage]?.delete}
        </Button>
      </div>
    </div>
  );
};

export default DraftCard;