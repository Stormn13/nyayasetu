import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import TrustSignalBanner from '../../components/ui/TrustSignalBanner';
import DocumentTypeSelector from './components/DocumentTypeSelector';
import DocumentForm from './components/DocumentForm';
import DocumentPreview from './components/DocumentPreview';
import AIAssistancePanel from './components/AIAssistancePanel';

const LegalDraftGenerator = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedDocumentType, setSelectedDocumentType] = useState('');
  const [formData, setFormData] = useState({});
  const [generatedContent, setGeneratedContent] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeView, setActiveView] = useState('form'); // 'form' or 'preview' for mobile
  const [showAIPanel, setShowAIPanel] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const handleDocumentTypeSelect = (type) => {
    setSelectedDocumentType(type);
    setFormData({});
    setGeneratedContent(null);
  };

  const handleFormDataChange = (data) => {
    setFormData(data);
  };

  const handleGenerateDocument = async () => {
    setIsGenerating(true);
    
    // Simulate AI document generation
    setTimeout(() => {
      const mockContent = {
        en: generateMockContent('en'),
        hi: generateMockContent('hi')
      };
      setGeneratedContent(mockContent);
      setIsGenerating(false);
      setActiveView('preview'); // Switch to preview on mobile
    }, 3000);
  };

  const generateMockContent = (language) => {
    const templates = {
      'legal-notice': {
        en: `LEGAL NOTICE

To,
${formData?.recipientName || '[Recipient Name]'}
${formData?.recipientAddress || '[Recipient Address]'}

Subject: ${formData?.subject || 'Legal Notice'}

Dear Sir/Madam,

I, ${formData?.senderName || '[Your Name]'}, residing at ${formData?.senderAddress || '[Your Address]'}, through this legal notice, bring to your attention the following matter:

${formData?.issueDescription || '[Issue description will appear here]'}

You are hereby called upon to ${formData?.demandedAction || '[Demanded action]'} within ${getTimeframe(formData?.urgency)} from the receipt of this notice, failing which I shall be constrained to initiate appropriate legal proceedings against you without any further reference.

Please treat this as urgent and act accordingly.

Yours faithfully,

${formData?.senderName || '[Your Name]'}
Date: ${new Date()?.toLocaleDateString('en-IN')}
Place: ${formData?.state || '[State]'}`,

        hi: `कानूनी नोटिस

प्रति,
${formData?.recipientName || '[प्राप्तकर्ता का नाम]'}
${formData?.recipientAddress || '[प्राप्तकर्ता का पता]'}

विषय: ${formData?.subject || 'कानूनी नोटिस'}

महोदय/महोदया,

मैं, ${formData?.senderName || '[आपका नाम]'}, निवासी ${formData?.senderAddress || '[आपका पता]'}, इस कानूनी नोटिस के माध्यम से आपके ध्यान में निम्नलिखित मामला लाता हूं:

${formData?.issueDescription || '[समस्या का विवरण यहां दिखाई देगा]'}

आपसे अनुरोध है कि इस नोटिस की प्राप्ति से ${getTimeframe(formData?.urgency, 'hi')} के भीतर ${formData?.demandedAction || '[मांगी गई कार्रवाई]'} करें, अन्यथा मैं आपके विरुद्ध उचित कानूनी कार्यवाही शुरू करने के लिए बाध्य होऊंगा।

कृपया इसे तत्काल मानें और तदनुसार कार्य करें।

आपका विश्वासी,

${formData?.senderName || '[आपका नाम]'}
दिनांक: ${new Date()?.toLocaleDateString('hi-IN')}
स्थान: ${formData?.state || '[राज्य]'}`
      }
    };

    return templates?.[selectedDocumentType]?.[language] || templates?.['legal-notice']?.[language];
  };

  const getTimeframe = (urgency, lang = 'en') => {
    const timeframes = {
      en: {
        immediate: '24 hours',
        urgent: '7 days',
        normal: '15 days',
        standard: '30 days'
      },
      hi: {
        immediate: '24 घंटे',
        urgent: '7 दिन',
        normal: '15 दिन',
        standard: '30 दिन'
      }
    };
    return timeframes?.[lang]?.[urgency] || timeframes?.[lang]?.normal;
  };

  const handleExport = (type) => {
    switch (type) {
      case 'pdf':
        // Simulate PDF download
        alert(currentLanguage === 'en' ? 'PDF download started...' : 'PDF डाउनलोड शुरू हो गया...');
        break;
      case 'email':
        // Simulate email sending
        alert(currentLanguage === 'en' ? 'Email composition opened...' : 'ईमेल रचना खोली गई...');
        break;
      case 'whatsapp':
        // Simulate WhatsApp sharing
        alert(currentLanguage === 'en' ? 'WhatsApp sharing opened...' : 'WhatsApp साझाकरण खोला गया...');
        break;
    }
  };

  const handleSaveDraft = () => {
    // Simulate saving to user dashboard
    const drafts = JSON.parse(localStorage.getItem('savedDrafts') || '[]');
    const newDraft = {
      id: Date.now(),
      type: selectedDocumentType,
      formData,
      content: generatedContent,
      createdAt: new Date()?.toISOString(),
      title: formData?.subject || `${selectedDocumentType} Draft`
    };
    drafts?.push(newDraft);
    localStorage.setItem('savedDrafts', JSON.stringify(drafts));
    
    alert(currentLanguage === 'en' ? 'Draft saved successfully!' : 'मसौदा सफलतापूर्वक सेव हो गया!');
  };

  const handleSuggestionApply = (suggestion) => {
    // Apply AI suggestion to the document
    alert(currentLanguage === 'en' ? 'Suggestion applied!' : 'सुझाव लागू किया गया!');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <button onClick={() => navigate('/home-landing')} className="hover:text-foreground transition-smooth">
            {currentLanguage === 'en' ? 'Home' : 'होम'}
          </button>
          <Icon name="ChevronRight" size={14} />
          <span className="text-foreground font-medium">
            {currentLanguage === 'en' ? 'Legal Draft Generator' : 'कानूनी मसौदा जेनरेटर'}
          </span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="FileText" size={24} className="text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {currentLanguage === 'en' ? 'Legal Draft Generator' : 'कानूनी मसौदा जेनरेटर'}
              </h1>
              <p className="text-muted-foreground">
                {currentLanguage === 'en' ?'Create professional legal documents with AI assistance' :'AI सहायता के साथ पेशेवर कानूनी दस्तावेज़ बनाएं'
                }
              </p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center space-x-4 text-sm">
            <div className={`flex items-center space-x-2 ${!selectedDocumentType ? 'text-primary' : 'text-success'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                !selectedDocumentType ? 'bg-primary text-primary-foreground' : 'bg-success text-success-foreground'
              }`}>
                {!selectedDocumentType ? '1' : <Icon name="Check" size={12} />}
              </div>
              <span>{currentLanguage === 'en' ? 'Select Type' : 'प्रकार चुनें'}</span>
            </div>
            <div className="w-8 h-0.5 bg-border"></div>
            <div className={`flex items-center space-x-2 ${
              !selectedDocumentType ? 'text-muted-foreground' : 
              !generatedContent ? 'text-primary' : 'text-success'
            }`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                !selectedDocumentType ? 'bg-muted text-muted-foreground' :
                !generatedContent ? 'bg-primary text-primary-foreground' : 'bg-success text-success-foreground'
              }`}>
                {!selectedDocumentType ? '2' : !generatedContent ? '2' : <Icon name="Check" size={12} />}
              </div>
              <span>{currentLanguage === 'en' ? 'Fill Details' : 'विवरण भरें'}</span>
            </div>
            <div className="w-8 h-0.5 bg-border"></div>
            <div className={`flex items-center space-x-2 ${
              !generatedContent ? 'text-muted-foreground' : 'text-primary'
            }`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                !generatedContent ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground'
              }`}>
                3
              </div>
              <span>{currentLanguage === 'en' ? 'Review & Export' : 'समीक्षा और निर्यात'}</span>
            </div>
          </div>
        </div>

        {/* Mobile View Toggle */}
        <div className="lg:hidden mb-6">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setActiveView('form')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${
                activeView === 'form' 
                  ? 'bg-background text-foreground shadow-sm' :'text-muted-foreground'
              }`}
            >
              {currentLanguage === 'en' ? 'Form' : 'फॉर्म'}
            </button>
            <button
              onClick={() => setActiveView('preview')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-smooth ${
                activeView === 'preview' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground'
              }`}
              disabled={!generatedContent}
            >
              {currentLanguage === 'en' ? 'Preview' : 'पूर्वावलोकन'}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Form */}
          <div className={`space-y-6 ${activeView === 'preview' ? 'hidden lg:block' : ''}`}>
            {!selectedDocumentType ? (
              <DocumentTypeSelector
                selectedType={selectedDocumentType}
                onTypeSelect={handleDocumentTypeSelect}
              />
            ) : (
              <>
                {/* Document Type Selected */}
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                        <Icon name="Check" size={16} className="text-success" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">
                          {selectedDocumentType?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase())}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {currentLanguage === 'en' ? 'Document type selected' : 'दस्तावेज़ प्रकार चुना गया'}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedDocumentType('')}
                      iconName="X"
                    >
                      {currentLanguage === 'en' ? 'Change' : 'बदलें'}
                    </Button>
                  </div>
                </div>

                {/* Document Form */}
                <DocumentForm
                  documentType={selectedDocumentType}
                  formData={formData}
                  onFormDataChange={handleFormDataChange}
                  onGenerate={handleGenerateDocument}
                  isGenerating={isGenerating}
                />
              </>
            )}

            {/* AI Assistance Toggle */}
            {selectedDocumentType && (
              <div className="lg:hidden">
                <Button
                  variant="outline"
                  onClick={() => setShowAIPanel(!showAIPanel)}
                  iconName="Zap"
                  iconPosition="left"
                  className="w-full"
                >
                  {currentLanguage === 'en' ? 'AI Assistant' : 'AI सहायक'}
                </Button>
                
                {showAIPanel && (
                  <div className="mt-4">
                    <AIAssistancePanel
                      documentType={selectedDocumentType}
                      formData={formData}
                      onSuggestionApply={handleSuggestionApply}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Panel - Preview */}
          <div className={`space-y-6 ${activeView === 'form' ? 'hidden lg:block' : ''}`}>
            <DocumentPreview
              documentType={selectedDocumentType}
              formData={formData}
              generatedContent={generatedContent}
              onExport={handleExport}
              onSave={handleSaveDraft}
            />

            {/* AI Assistance Panel - Desktop */}
            {selectedDocumentType && (
              <div className="hidden lg:block">
                <AIAssistancePanel
                  documentType={selectedDocumentType}
                  formData={formData}
                  onSuggestionApply={handleSuggestionApply}
                />
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        {generatedContent && (
          <div className="mt-8 bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {currentLanguage === 'en' ? 'What\'s Next?' : 'आगे क्या करें?'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg">
                <Icon name="Download" size={20} className="text-primary" />
                <div>
                  <h4 className="font-medium text-foreground">
                    {currentLanguage === 'en' ? 'Download PDF' : 'PDF डाउनलोड करें'}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {currentLanguage === 'en' ? 'Get a professional PDF copy' : 'एक पेशेवर PDF कॉपी प्राप्त करें'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg">
                <Icon name="Users" size={20} className="text-secondary" />
                <div>
                  <h4 className="font-medium text-foreground">
                    {currentLanguage === 'en' ? 'Find Lawyers' : 'वकील खोजें'}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {currentLanguage === 'en' ? 'Get legal consultation' : 'कानूनी सलाह लें'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg">
                <Icon name="LayoutDashboard" size={20} className="text-accent" />
                <div>
                  <h4 className="font-medium text-foreground">
                    {currentLanguage === 'en' ? 'Track Progress' : 'प्रगति ट्रैक करें'}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {currentLanguage === 'en' ? 'Monitor your case status' : 'अपने मामले की स्थिति देखें'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <TrustSignalBanner />
    </div>
  );
};

export default LegalDraftGenerator;