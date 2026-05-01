import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import ChatMessage from './components/ChatMessage';
import CategorySelector from './components/CategorySelector';
import JurisdictionSelector from './components/JurisdictionSelector';
import ConfidenceIndicator from './components/ConfidenceIndicator';
import WarningIndicator from './components/WarningIndicator';
import ChatInput from './components/ChatInput';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const LegalIntakeChatbot = () => {
  const navigate = useNavigate();
  const chatContainerRef = useRef(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentStep, setCurrentStep] = useState(1);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [caseData, setCaseData] = useState({
    description: '',
    category: null,
    jurisdiction: null,
    additionalDetails: '',
    confidence: null,
    warnings: []
  });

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
    // Initialize conversation
    if (messages?.length === 0) {
      addBotMessage(
        currentLanguage === 'en' ? `Hello! I'm your legal assistant. I'll help you understand your legal situation through a few simple questions.\n\nLet's start - please describe your legal issue or problem in your own words.`
          : `नमस्ते! मैं आपका कानूनी सहायक हूं। मैं कुछ सरल प्रश्नों के माध्यम से आपकी कानूनी स्थिति को समझने में आपकी सहायता करूंगा।\n\nआइए शुरू करते हैं - कृपया अपनी कानूनी समस्या या मुद्दे का अपने शब्दों में वर्णन करें।`
      );
    }
  }, [currentLanguage]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages are added
    if (chatContainerRef?.current) {
      chatContainerRef.current.scrollTop = chatContainerRef?.current?.scrollHeight;
    }
  }, [messages, isTyping]);

  const addBotMessage = (message, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        message,
        isUser: false,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, delay);
  };

  const addUserMessage = (message) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      message,
      isUser: true,
      timestamp: new Date()
    }]);
  };

  const handleSendMessage = (message) => {
    addUserMessage(message);
    processUserInput(message);
  };

  const processUserInput = (input) => {
    switch (currentStep) {
      case 1:
        // Case description
        setCaseData(prev => ({ ...prev, description: input }));
        setCurrentStep(2);
        setTimeout(() => {
          addBotMessage(
            currentLanguage === 'en'
              ? `Thank you for describing your situation. Now, let me help you categorize your legal issue to provide better guidance.`
              : `आपकी स्थिति का वर्णन करने के लिए धन्यवाद। अब, बेहतर मार्गदर्शन प्रदान करने के लिए मैं आपकी कानूनी समस्या को वर्गीकृत करने में आपकी सहायता करूंगा।`
          );
        }, 500);
        break;

      case 3:
        // Additional details after category selection
        setCaseData(prev => ({ ...prev, additionalDetails: input }));
        setCurrentStep(4);
        setTimeout(() => {
          addBotMessage(
            currentLanguage === 'en'
              ? `Perfect! Now I need to know your location to provide jurisdiction-specific guidance.`
              : `बहुत बढ़िया! अब मुझे क्षेत्राधिकार-विशिष्ट मार्गदर्शन प्रदान करने के लिए आपका स्थान जानना होगा।`
          );
        }, 500);
        break;

      case 5:
        // Final analysis
        performCaseAnalysis();
        break;

      default:
        break;
    }
  };

  const handleCategorySelect = (category) => {
    setCaseData(prev => ({ ...prev, category }));
    addUserMessage(category?.label?.[currentLanguage]);
    setCurrentStep(3);
    
    setTimeout(() => {
      addBotMessage(
        currentLanguage === 'en' ? `Great! You've selected "${category?.label?.en}". Can you provide any additional details about your specific situation? For example, dates, amounts involved, or any documents you have.`
          : `बहुत बढ़िया! आपने "${category?.label?.hi}" चुना है। क्या आप अपनी विशिष्ट स्थिति के बारे में कोई अतिरिक्त विवरण प्रदान कर सकते हैं? उदाहरण के लिए, तारीखें, शामिल राशि, या आपके पास कोई दस्तावेज़।`
      );
    }, 500);
  };

  const handleJurisdictionSelect = (jurisdiction) => {
    setCaseData(prev => ({ ...prev, jurisdiction }));
    addUserMessage(jurisdiction?.label?.[currentLanguage]);
    setCurrentStep(5);
    
    setTimeout(() => {
      addBotMessage(
        currentLanguage === 'en'
          ? `Thank you! Based in ${jurisdiction?.label?.en}. Is there anything else important about your case that you'd like me to know before I analyze your situation?`
          : `धन्यवाद! ${jurisdiction?.label?.hi} में स्थित। क्या आपके मामले के बारे में कोई और महत्वपूर्ण बात है जो आप चाहते हैं कि मैं आपकी स्थिति का विश्लेषण करने से पहले जानूं?`
      );
    }, 500);
  };

  const performCaseAnalysis = () => {
    setCurrentStep(6);
    setIsTyping(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = generateMockAnalysis();
      setCaseData(prev => ({ 
        ...prev, 
        confidence: mockAnalysis?.confidence,
        warnings: mockAnalysis?.warnings 
      }));
      
      setMessages(prev => [...prev, {
        id: Date.now(),
        message: mockAnalysis?.message,
        isUser: false,
        timestamp: new Date(),
        analysis: mockAnalysis
      }]);
      setIsTyping(false);
    }, 3000);
  };

  const generateMockAnalysis = () => {
    const confidenceLevels = ['high', 'medium', 'low'];
    const warningTypes = ['frivolous', 'insufficient', 'complex'];
    
    const confidence = confidenceLevels?.[Math.floor(Math.random() * confidenceLevels?.length)];
    const hasWarning = Math.random() > 0.6;
    const warnings = hasWarning ? [warningTypes?.[Math.floor(Math.random() * warningTypes?.length)]] : [];

    const analysisMessages = {
      en: {
        high: `Excellent! Based on your case details, I've identified strong legal grounds for your ${caseData?.category?.label?.en || 'legal issue'}. Here's my analysis:`,
        medium: `Good news! Your ${caseData?.category?.label?.en || 'legal issue'} case shows moderate potential. Here's what I found:`,
        low: `I've analyzed your ${caseData?.category?.label?.en || 'legal issue'} case. While there are some challenges, here's my assessment:`
      },
      hi: {
        high: `उत्कृष्ट! आपके मामले के विवरण के आधार पर, मैंने आपकी ${caseData?.category?.label?.hi || 'कानूनी समस्या'} के लिए मजबूत कानूनी आधार की पहचान की है। यहाँ मेरा विश्लेषण है:`,
        medium: `अच्छी खबर! आपका ${caseData?.category?.label?.hi || 'कानूनी समस्या'} मामला मध्यम संभावना दिखाता है। यहाँ मैंने जो पाया है:`,
        low: `मैंने आपके ${caseData?.category?.label?.hi || 'कानूनी समस्या'} मामले का विश्लेषण किया है। जबकि कुछ चुनौतियां हैं, यहाँ मेरा आकलन है:`
      }
    };

    return {
      confidence,
      warnings,
      message: analysisMessages?.[currentLanguage]?.[confidence]
    };
  };

  const handleProceedToResults = () => {
    // Save case data to localStorage for the results page
    localStorage.setItem('caseAnalysisData', JSON.stringify({
      ...caseData,
      analysisDate: new Date()?.toISOString(),
      conversationId: Date.now()
    }));
    
    navigate('/case-prediction-results');
  };

  const renderStepContent = () => {
    const lastMessage = messages?.[messages?.length - 1];
    
    if (currentStep === 2 && !isTyping) {
      return (
        <div className="mt-4">
          <CategorySelector
            onSelect={handleCategorySelect}
            selectedCategory={caseData?.category}
            currentLanguage={currentLanguage}
          />
        </div>
      );
    }

    if (currentStep === 4 && !isTyping) {
      return (
        <div className="mt-4">
          <JurisdictionSelector
            onSelect={handleJurisdictionSelect}
            selectedJurisdiction={caseData?.jurisdiction}
            currentLanguage={currentLanguage}
          />
        </div>
      );
    }

    if (currentStep === 6 && lastMessage?.analysis) {
      return (
        <div className="mt-4 space-y-4">
          <ConfidenceIndicator
            confidence={caseData?.confidence}
            currentLanguage={currentLanguage}
          />
          {caseData?.warnings?.map((warning, index) => (
            <WarningIndicator
              key={index}
              type={warning}
              currentLanguage={currentLanguage}
            />
          ))}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              onClick={handleProceedToResults}
              className="flex-1"
              iconName="ArrowRight"
              iconPosition="right"
            >
              {currentLanguage === 'en' ? 'View Detailed Results' : 'विस्तृत परिणाम देखें'}
            </Button>
            
            <Button
              variant="outline"
              onClick={() => navigate('/legal-draft-generator')}
              iconName="FileText"
              iconPosition="left"
            >
              {currentLanguage === 'en' ? 'Generate Documents' : 'दस्तावेज़ बनाएं'}
            </Button>
          </div>
        </div>
      );
    }

    return null;
  };

  const steps = [
    {
      id: 1,
      label: { en: 'Describe Issue', hi: 'समस्या बताएं' },
      icon: 'MessageSquare'
    },
    {
      id: 2,
      label: { en: 'Select Category', hi: 'श्रेणी चुनें' },
      icon: 'Grid3x3'
    },
    {
      id: 3,
      label: { en: 'Add Details', hi: 'विवरण जोड़ें' },
      icon: 'FileText'
    },
    {
      id: 4,
      label: { en: 'Choose Location', hi: 'स्थान चुनें' },
      icon: 'MapPin'
    },
    {
      id: 5,
      label: { en: 'Final Details', hi: 'अंतिम विवरण' },
      icon: 'Info'
    },
    {
      id: 6,
      label: { en: 'Analysis', hi: 'विश्लेषण' },
      icon: 'Brain'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Progress Indicator */}
        <div className="mb-6">
          <ProgressIndicator
            currentStep={currentStep}
            totalSteps={6}
            steps={steps}
            currentLanguage={currentLanguage}
          />
        </div>

        {/* Chat Container */}
        <div className="bg-card border border-border rounded-lg shadow-soft overflow-hidden">
          {/* Chat Header */}
          <div className="bg-primary text-primary-foreground p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <Icon name="Bot" size={20} />
              </div>
              <div>
                <h1 className="font-heading font-semibold text-lg">
                  {currentLanguage === 'en' ? 'Legal Assistant' : 'कानूनी सहायक'}
                </h1>
                <p className="text-sm text-primary-foreground/80">
                  {currentLanguage === 'en' ? 'AI-powered legal guidance for Indian citizens' : 'भारतीय नागरिकों के लिए AI-संचालित कानूनी मार्गदर्शन'}
                </p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div 
            ref={chatContainerRef}
            className="h-96 md:h-[500px] overflow-y-auto p-4 space-y-4"
          >
            {messages?.map((message) => (
              <ChatMessage
                key={message?.id}
                message={message?.message}
                isUser={message?.isUser}
                timestamp={message?.timestamp}
              />
            ))}
            
            {isTyping && <ChatMessage message="" isUser={false} timestamp={new Date()} isTyping={true} />}
            
            {renderStepContent()}
          </div>

          {/* Chat Input */}
          {currentStep < 6 && (
            <ChatInput
              onSendMessage={handleSendMessage}
              currentLanguage={currentLanguage}
              disabled={isTyping || currentStep === 2 || currentStep === 4}
            />
          )}
        </div>

        {/* Help Section */}
        <div className="mt-6 bg-muted/50 border border-border rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="HelpCircle" size={20} className="text-primary mt-0.5" />
            <div className="flex-1">
              <h3 className="font-medium text-foreground text-sm mb-2">
                {currentLanguage === 'en' ? 'Need Help?' : 'सहायता चाहिए?'}
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                {currentLanguage === 'en' ? 'This AI assistant helps you understand your legal situation. Be as detailed as possible for better guidance. Your information is secure and confidential.' : 'यह AI सहायक आपकी कानूनी स्थिति को समझने में आपकी सहायता करता है। बेहतर मार्गदर्शन के लिए यथासंभव विस्तृत जानकारी दें। आपकी जानकारी सुरक्षित और गोपनीय है।'}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/lawyer-directory')}
                  iconName="Users"
                  iconPosition="left"
                >
                  {currentLanguage === 'en' ? 'Find Lawyers' : 'वकील खोजें'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/user-dashboard')}
                  iconName="LayoutDashboard"
                  iconPosition="left"
                >
                  {currentLanguage === 'en' ? 'My Dashboard' : 'मेरा डैशबोर्ड'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalIntakeChatbot;