import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ caseData, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isSharing, setIsSharing] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const labels = {
    en: {
      generateDraft: 'Generate Legal Draft',
      findLawyers: 'Find Lawyers',
      downloadPDF: 'Download Summary',
      shareResults: 'Share Results',
      backToDashboard: 'Back to Dashboard',
      startNewCase: 'Start New Case',
      shareViaWhatsApp: 'Share via WhatsApp',
      shareViaEmail: 'Share via Email',
      copyLink: 'Copy Link',
      saveToProfile: 'Save to Profile',
      scheduleConsultation: 'Schedule Consultation'
    },
    hi: {
      generateDraft: 'कानूनी मसौदा बनाएं',
      findLawyers: 'वकील खोजें',
      downloadPDF: 'सारांश डाउनलोड करें',
      shareResults: 'परिणाम साझा करें',
      backToDashboard: 'डैशबोर्ड पर वापस',
      startNewCase: 'नया मामला शुरू करें',
      shareViaWhatsApp: 'व्हाट्सएप के माध्यम से साझा करें',
      shareViaEmail: 'ईमेल के माध्यम से साझा करें',
      copyLink: 'लिंक कॉपी करें',
      saveToProfile: 'प्रोफ़ाइल में सहेजें',
      scheduleConsultation: 'परामर्श निर्धारित करें'
    }
  };

  const handleGenerateDraft = () => {
    // Pass case data to legal draft generator
    navigate('/legal-draft-generator', { 
      state: { 
        caseData: caseData,
        fromPrediction: true 
      } 
    });
  };

  const handleFindLawyers = () => {
    // Pass case type and location to lawyer directory
    navigate('/lawyer-directory', { 
      state: { 
        caseType: caseData?.caseType,
        jurisdiction: caseData?.jurisdiction,
        fromPrediction: true 
      } 
    });
  };

  const handleDownloadPDF = async () => {
    setIsSharing(true);
    try {
      // Mock PDF generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create mock PDF download
      const element = document.createElement('a');
      element.href = 'data:application/pdf;base64,mock-pdf-content';
      element.download = `case-prediction-${Date.now()}.pdf`;
      document.body?.appendChild(element);
      element?.click();
      document.body?.removeChild(element);
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      setIsSharing(false);
    }
  };

  const handleShareWhatsApp = () => {
    const message = encodeURIComponent(
      `Check out my legal case prediction results from NyaySetu: ${window.location?.href}`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
    setShowShareMenu(false);
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent('Legal Case Prediction Results - NyaySetu');
    const body = encodeURIComponent(
      `I've received my legal case prediction results from NyaySetu. View them here: ${window.location?.href}`
    );
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    setShowShareMenu(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(window.location?.href);
      // Show success toast (mock)
      console.log('Link copied to clipboard');
    } catch (error) {
      console.error('Failed to copy link:', error);
    }
    setShowShareMenu(false);
  };

  const handleSaveToProfile = () => {
    // Mock save to user profile
    const savedCases = JSON.parse(localStorage.getItem('savedCases') || '[]');
    const newCase = {
      id: Date.now(),
      ...caseData,
      savedAt: new Date()?.toISOString(),
      type: 'prediction'
    };
    savedCases?.push(newCase);
    localStorage.setItem('savedCases', JSON.stringify(savedCases));
    
    // Show success message (mock)
    console.log('Case saved to profile');
  };

  const handleScheduleConsultation = () => {
    // Navigate to consultation scheduling page
    navigate('/schedule-consultation', { 
      state: { 
        caseData: caseData,
        fromPrediction: true 
      } 
    });
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Primary Actions */}
      <div className="space-y-4 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {currentLanguage === 'en' ? 'Next Steps' : 'अगले कदम'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            variant="default"
            size="lg"
            onClick={handleGenerateDraft}
            iconName="FileText"
            iconPosition="left"
            className="w-full justify-start"
          >
            {labels?.[currentLanguage]?.generateDraft}
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleFindLawyers}
            iconName="Users"
            iconPosition="left"
            className="w-full justify-start"
          >
            {labels?.[currentLanguage]?.findLawyers}
          </Button>
        </div>

        <Button
          variant="secondary"
          size="lg"
          onClick={handleScheduleConsultation}
          iconName="Calendar"
          iconPosition="left"
          className="w-full justify-start"
        >
          {labels?.[currentLanguage]?.scheduleConsultation}
        </Button>
      </div>
      {/* Secondary Actions */}
      <div className="border-t border-border pt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownloadPDF}
            loading={isSharing}
            iconName="Download"
            iconPosition="left"
            className="justify-start"
          >
            {labels?.[currentLanguage]?.downloadPDF}
          </Button>

          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowShareMenu(!showShareMenu)}
              iconName="Share"
              iconPosition="left"
              className="justify-start w-full"
            >
              {labels?.[currentLanguage]?.shareResults}
            </Button>

            {/* Share Menu */}
            {showShareMenu && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                <div className="py-1">
                  <button
                    onClick={handleShareWhatsApp}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="MessageCircle" size={16} className="text-success" />
                    <span>{labels?.[currentLanguage]?.shareViaWhatsApp}</span>
                  </button>
                  
                  <button
                    onClick={handleShareEmail}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="Mail" size={16} className="text-primary" />
                    <span>{labels?.[currentLanguage]?.shareViaEmail}</span>
                  </button>
                  
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="Copy" size={16} className="text-accent" />
                    <span>{labels?.[currentLanguage]?.copyLink}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleSaveToProfile}
            iconName="Bookmark"
            iconPosition="left"
            className="justify-start"
          >
            {labels?.[currentLanguage]?.saveToProfile}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/user-dashboard')}
            iconName="ArrowLeft"
            iconPosition="left"
            className="justify-start"
          >
            {labels?.[currentLanguage]?.backToDashboard}
          </Button>
        </div>
      </div>
      {/* Click outside to close share menu */}
      {showShareMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowShareMenu(false)}
        />
      )}
      {/* New Case Action */}
      <div className="border-t border-border pt-4 mt-6">
        <Button
          variant="link"
          size="sm"
          onClick={() => navigate('/legal-intake-chatbot')}
          iconName="Plus"
          iconPosition="left"
          className="text-primary hover:text-primary/80"
        >
          {labels?.[currentLanguage]?.startNewCase}
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;