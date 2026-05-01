import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import TrustSignalBanner from '../../components/ui/TrustSignalBanner';
import CaseCard from './components/CaseCard';
import DraftCard from './components/DraftCard';
import ActivitySummary from './components/ActivitySummary';
import ProfileSettings from './components/ProfileSettings';
import SessionManager from './components/SessionManager';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('cases');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  // Mock data for cases
  const mockCases = [
    {
      id: 1,
      title: {
        en: 'Tenant Dispute - Security Deposit',
        hi: 'किरायेदार विवाद - सिक्यूरिटी डिपॉजिट'
      },
      description: {
        en: 'Landlord refusing to return security deposit after lease termination. Seeking legal remedy for recovery.',
        hi: 'पट्टा समाप्ति के बाद मकान मालिक सिक्यूरिटी डिपॉजिट वापस करने से इनकार कर रहा है। वसूली के लिए कानूनी उपाय की तलाश।'
      },
      confidence: 'High',
      status: 'completed',
      createdAt: '2025-10-12T10:30:00Z',
      icon: 'Home',
      hasDocuments: true
    },
    {
      id: 2,
      title: {
        en: 'Consumer Complaint - Defective Product',
        hi: 'उपभोक्ता शिकायत - दोषपूर्ण उत्पाद'
      },
      description: {
        en: 'Purchased electronic device with manufacturing defect. Company refusing replacement or refund.',
        hi: 'निर्माण दोष के साथ इलेक्ट्रॉनिक डिवाइस खरीदा। कंपनी प्रतिस्थापन या रिफंड से इनकार कर रही है।'
      },
      confidence: 'Medium',
      status: 'in-progress',
      createdAt: '2025-10-10T14:15:00Z',
      icon: 'ShoppingCart',
      hasDocuments: false
    },
    {
      id: 3,
      title: {
        en: 'Employment Issue - Unpaid Wages',
        hi: 'रोजगार समस्या - अवैतनिक मजदूरी'
      },
      description: {
        en: 'Former employer has not paid final salary and pending dues for 3 months after resignation.',
        hi: 'पूर्व नियोक्ता ने इस्तीफे के बाद 3 महीने तक अंतिम वेतन और बकाया राशि का भुगतान नहीं किया है।'
      },
      confidence: 'High',
      status: 'pending',
      createdAt: '2025-10-08T09:45:00Z',
      icon: 'Briefcase',
      hasDocuments: true
    }
  ];

  // Mock data for drafts
  const mockDrafts = [
    {
      id: 1,
      title: {
        en: 'Legal Notice - Security Deposit Recovery',
        hi: 'कानूनी नोटिस - सिक्यूरिटी डिपॉजिट रिकवरी'
      },
      description: {
        en: 'Formal notice to landlord for security deposit return',
        hi: 'सिक्यूरिटी डिपॉजिट वापसी के लिए मकान मालिक को औपचारिक नोटिस'
      },
      type: 'notice',
      lastModified: '2025-10-13T16:20:00Z'
    },
    {
      id: 2,
      title: {
        en: 'Consumer Complaint Application',
        hi: 'उपभोक्ता शिकायत आवेदन'
      },
      description: {
        en: 'Application for consumer forum regarding defective product',
        hi: 'दोषपूर्ण उत्पाद के संबंध में उपभोक्ता फोरम के लिए आवेदन'
      },
      type: 'complaint',
      lastModified: '2025-10-11T11:30:00Z'
    },
    {
      id: 3,
      title: {
        en: 'Employment Contract Review',
        hi: 'रोजगार अनुबंध समीक्षा'
      },
      description: {
        en: 'Draft contract review with recommended changes',
        hi: 'अनुशंसित परिवर्तनों के साथ मसौदा अनुबंध समीक्षा'
      },
      type: 'contract',
      lastModified: '2025-10-09T13:45:00Z'
    },
    {
      id: 4,
      title: {
        en: 'Copyright Takedown Notice',
        hi: 'कॉपीराइट टेकडाउन नोटिस'
      },
      description: {
        en: 'DMCA takedown notice for copyright infringement',
        hi: 'कॉपीराइट उल्लंघन के लिए डीएमसीए टेकडाउन नोटिस'
      },
      type: 'copyright',
      lastModified: '2025-10-07T15:10:00Z'
    }
  ];

  const tabs = [
    {
      id: 'cases',
      label: { en: 'My Cases', hi: 'मेरे मामले' },
      icon: 'Briefcase',
      count: mockCases?.length
    },
    {
      id: 'drafts',
      label: { en: 'Saved Drafts', hi: 'सहेजे गए मसौदे' },
      icon: 'FileText',
      count: mockDrafts?.length
    },
    {
      id: 'profile',
      label: { en: 'Profile & Privacy', hi: 'प्रोफ़ाइल और गोपनीयता' },
      icon: 'User',
      count: null
    }
  ];

  const handleStartNewCase = () => {
    navigate('/legal-intake-chatbot');
  };

  const handleGenerateDocument = () => {
    navigate('/legal-draft-generator');
  };

  const handleViewPrediction = (caseId) => {
    navigate(`/case-prediction-results?caseId=${caseId}`);
  };

  const handleDownloadPDF = (caseId) => {
    // Mock PDF download
    console.log(`Downloading PDF for case ${caseId}`);
  };

  const handleViewDocuments = (caseId) => {
    navigate(`/legal-draft-generator?caseId=${caseId}`);
  };

  const handleEditDraft = (draftId) => {
    navigate(`/legal-draft-generator?draftId=${draftId}`);
  };

  const handleDuplicateDraft = (draftId) => {
    console.log(`Duplicating draft ${draftId}`);
  };

  const handleExportDraft = (draftId) => {
    console.log(`Exporting draft ${draftId}`);
  };

  const handleDeleteDraft = (draftId) => {
    console.log(`Deleting draft ${draftId}`);
  };

  const labels = {
    en: {
      dashboard: 'Dashboard',
      welcome: 'Welcome back',
      overview: 'Overview'
    },
    hi: {
      dashboard: 'डैशबोर्ड',
      welcome: 'वापसी पर स्वागत',
      overview: 'अवलोकन'
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'cases':
        return (
          <div className="space-y-6">
            {mockCases?.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockCases?.map((caseData) => (
                  <CaseCard
                    key={caseData?.id}
                    caseData={caseData}
                    onViewPrediction={handleViewPrediction}
                    onDownloadPDF={handleDownloadPDF}
                    onViewDocuments={handleViewDocuments}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Icon name="Briefcase" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {currentLanguage === 'en' ? 'No cases yet' : 'अभी तक कोई मामला नहीं'}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {currentLanguage === 'en' ?'Start your first legal case to get AI-powered insights' :'एआई-संचालित अंतर्दृष्टि प्राप्त करने के लिए अपना पहला कानूनी मामला शुरू करें'
                  }
                </p>
                <Button onClick={handleStartNewCase}>
                  {currentLanguage === 'en' ? 'Start New Case' : 'नया मामला शुरू करें'}
                </Button>
              </div>
            )}
          </div>
        );

      case 'drafts':
        return (
          <div className="space-y-6">
            {mockDrafts?.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockDrafts?.map((draft) => (
                  <DraftCard
                    key={draft?.id}
                    draftData={draft}
                    onEdit={handleEditDraft}
                    onDuplicate={handleDuplicateDraft}
                    onExport={handleExportDraft}
                    onDelete={handleDeleteDraft}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {currentLanguage === 'en' ? 'No drafts saved' : 'कोई मसौदा सहेजा नहीं गया'}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {currentLanguage === 'en' ?'Create legal documents and save them as drafts' :'कानूनी दस्तावेज़ बनाएं और उन्हें मसौदे के रूप में सहेजें'
                  }
                </p>
                <Button onClick={handleGenerateDocument}>
                  {currentLanguage === 'en' ? 'Generate Document' : 'दस्तावेज़ जेनरेट करें'}
                </Button>
              </div>
            )}
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <ProfileSettings />
            <SessionManager />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block w-80 space-y-6">
            <ActivitySummary
              onStartNewCase={handleStartNewCase}
              onGenerateDocument={handleGenerateDocument}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {labels?.[currentLanguage]?.dashboard}
              </h1>
              <p className="text-muted-foreground">
                {labels?.[currentLanguage]?.welcome}, Rajesh Kumar
              </p>
            </div>

            {/* Mobile Activity Summary */}
            <div className="lg:hidden mb-8">
              <ActivitySummary
                onStartNewCase={handleStartNewCase}
                onGenerateDocument={handleGenerateDocument}
              />
            </div>

            {/* Tabs Navigation */}
            <div className="mb-8">
              {/* Desktop Tabs */}
              <div className="hidden md:flex border-b border-border">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-6 py-3 border-b-2 font-medium transition-smooth ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span>{tab?.label?.[currentLanguage]}</span>
                    {tab?.count !== null && (
                      <span className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                        {tab?.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Mobile Tab Selector */}
              <div className="md:hidden">
                <Button
                  variant="outline"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="w-full justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <Icon name={tabs?.find(tab => tab?.id === activeTab)?.icon} size={18} />
                    <span>{tabs?.find(tab => tab?.id === activeTab)?.label?.[currentLanguage]}</span>
                  </div>
                  <Icon name={isMobileMenuOpen ? 'ChevronUp' : 'ChevronDown'} size={16} />
                </Button>

                {isMobileMenuOpen && (
                  <div className="mt-2 bg-card border border-border rounded-lg shadow-soft">
                    {tabs?.map((tab) => (
                      <button
                        key={tab?.id}
                        onClick={() => {
                          setActiveTab(tab?.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`flex items-center justify-between w-full px-4 py-3 text-left hover:bg-muted transition-smooth ${
                          activeTab === tab?.id ? 'bg-primary/10 text-primary' : 'text-foreground'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon name={tab?.icon} size={18} />
                          <span>{tab?.label?.[currentLanguage]}</span>
                        </div>
                        {tab?.count !== null && (
                          <span className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                            {tab?.count}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-96">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
      <TrustSignalBanner variant="footer" />
    </div>
  );
};

export default UserDashboard;