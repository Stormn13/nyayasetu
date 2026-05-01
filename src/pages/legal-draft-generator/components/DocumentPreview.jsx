import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DocumentPreview = ({ documentType, formData, generatedContent, onExport, onSave, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [previewLanguage, setPreviewLanguage] = useState('en');
  const [isEditing, setIsEditing] = useState(false);
  const [editableContent, setEditableContent] = useState('');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
    setPreviewLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  useEffect(() => {
    if (generatedContent) {
      setEditableContent(generatedContent?.[previewLanguage] || generatedContent?.en || '');
    }
  }, [generatedContent, previewLanguage]);

  const mockGeneratedContent = {
    en: `LEGAL NOTICE

To,
${formData?.recipientName || '[Recipient Name]'}
${formData?.recipientAddress || '[Recipient Address]'}

Subject: ${formData?.subject || 'Legal Notice for [Subject]'}

Dear Sir/Madam,

I, ${formData?.senderName || '[Your Name]'}, residing at ${formData?.senderAddress || '[Your Address]'}, through this legal notice, bring to your attention the following matter:

${formData?.issueDescription || '[Detailed description of the legal issue will appear here based on your input]'}

You are hereby called upon to ${formData?.demandedAction || '[Specific action demanded]'} within ${formData?.urgency === 'immediate' ? '24 hours' : formData?.urgency === 'urgent' ? '7 days' : formData?.urgency === 'normal' ? '15 days' : '30 days'} from the receipt of this notice, failing which I shall be constrained to initiate appropriate legal proceedings against you for the recovery of the said amount along with interest and costs, without any further reference to you.

Please treat this as urgent and act accordingly.

Yours faithfully,

${formData?.senderName || '[Your Name]'}
Date: ${new Date()?.toLocaleDateString('en-IN')}
Place: ${formData?.state || '[State]'}`,

    hi: `कानूनी नोटिस

प्रति,
${formData?.recipientName || '[प्राप्तकर्ता का नाम]'}
${formData?.recipientAddress || '[प्राप्तकर्ता का पता]'}

विषय: ${formData?.subject || '[विषय] के लिए कानूनी नोटिस'}

महोदय/महोदया,

मैं, ${formData?.senderName || '[आपका नाम]'}, निवासी ${formData?.senderAddress || '[आपका पता]'}, इस कानूनी नोटिस के माध्यम से आपके ध्यान में निम्नलिखित मामला लाता हूं:

${formData?.issueDescription || '[आपके इनपुट के आधार पर कानूनी समस्या का विस्तृत विवरण यहां दिखाई देगा]'}

आपसे अनुरोध है कि इस नोटिस की प्राप्ति से ${formData?.urgency === 'immediate' ? '24 घंटे' : formData?.urgency === 'urgent' ? '7 दिन' : formData?.urgency === 'normal' ? '15 दिन' : '30 दिन'} के भीतर ${formData?.demandedAction || '[मांगी गई विशिष्ट कार्रवाई]'} करें, अन्यथा मैं आपके विरुद्ध ब्याज और लागत सहित उक्त राशि की वसूली के लिए उचित कानूनी कार्यवाही शुरू करने के लिए बाध्य होऊंगा, बिना आपको कोई और संदर्भ दिए।

कृपया इसे तत्काल मानें और तदनुसार कार्य करें।

आपका विश्वासी,

${formData?.senderName || '[आपका नाम]'}
दिनांक: ${new Date()?.toLocaleDateString('hi-IN')}
स्थान: ${formData?.state || '[राज्य]'}`
  };

  const currentContent = generatedContent || mockGeneratedContent;

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    setIsEditing(false);
    // Here you would typically save the edited content
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditableContent(currentContent?.[previewLanguage] || currentContent?.en || '');
  };

  const getDocumentTitle = () => {
    const titles = {
      'legal-notice': { en: 'Legal Notice', hi: 'कानूनी नोटिस' },
      'complaint': { en: 'Legal Complaint', hi: 'कानूनी शिकायत' },
      'copyright-takedown': { en: 'Copyright Takedown Notice', hi: 'कॉपीराइट टेकडाउन नोटिस' },
      'demand-letter': { en: 'Demand Letter', hi: 'मांग पत्र' },
      'cease-desist': { en: 'Cease & Desist Letter', hi: 'बंद करो और रुको पत्र' },
      'agreement-draft': { en: 'Agreement Draft', hi: 'समझौता मसौदा' }
    };
    return titles?.[documentType]?.[currentLanguage] || titles?.['legal-notice']?.[currentLanguage];
  };

  if (!currentContent) {
    return (
      <div className={`bg-card border border-border rounded-lg p-8 text-center ${className}`}>
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="FileText" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {currentLanguage === 'en' ? 'Document Preview' : 'दस्तावेज़ पूर्वावलोकन'}
        </h3>
        <p className="text-muted-foreground mb-4">
          {currentLanguage === 'en' ?'Fill in the form details and generate your document to see the preview here' :'फॉर्म विवरण भरें और यहां पूर्वावलोकन देखने के लिए अपना दस्तावेज़ बनाएं'
          }
        </p>
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Zap" size={16} />
          <span>
            {currentLanguage === 'en' ? 'AI-powered legal formatting' : 'AI-संचालित कानूनी स्वरूपण'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      {/* Preview Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {getDocumentTitle()}
            </h3>
            <p className="text-sm text-muted-foreground">
              {currentLanguage === 'en' ? 'Live Preview' : 'लाइव पूर्वावलोकन'}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Language Toggle for Preview */}
            <div className="flex items-center bg-muted rounded-md p-1">
              <button
                onClick={() => setPreviewLanguage('en')}
                className={`px-3 py-1 text-xs font-medium rounded transition-smooth ${
                  previewLanguage === 'en' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setPreviewLanguage('hi')}
                className={`px-3 py-1 text-xs font-medium rounded transition-smooth ${
                  previewLanguage === 'hi' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                हिं
              </button>
            </div>
            
            {/* Edit Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={isEditing ? handleSaveEdit : handleEdit}
              iconName={isEditing ? "Check" : "Edit"}
              iconPosition="left"
            >
              {isEditing 
                ? (currentLanguage === 'en' ? 'Save' : 'सेव') 
                : (currentLanguage === 'en' ? 'Edit' : 'संपादित')
              }
            </Button>
          </div>
        </div>

        {/* Quality Indicators */}
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1 text-success">
            <Icon name="CheckCircle" size={12} />
            <span>{currentLanguage === 'en' ? 'Legal Format' : 'कानूनी प्रारूप'}</span>
          </div>
          <div className="flex items-center space-x-1 text-success">
            <Icon name="Shield" size={12} />
            <span>{currentLanguage === 'en' ? 'Compliant' : 'अनुपालित'}</span>
          </div>
          <div className="flex items-center space-x-1 text-warning">
            <Icon name="Clock" size={12} />
            <span>{currentLanguage === 'en' ? 'Draft Version' : 'मसौदा संस्करण'}</span>
          </div>
        </div>
      </div>
      {/* Document Content */}
      <div className="p-6">
        {isEditing ? (
          <div className="space-y-4">
            <textarea
              value={editableContent}
              onChange={(e) => setEditableContent(e?.target?.value)}
              className="w-full min-h-96 p-4 border border-border rounded-md bg-background text-foreground font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ fontFamily: 'monospace' }}
            />
            <div className="flex items-center justify-end space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancelEdit}
              >
                {currentLanguage === 'en' ? 'Cancel' : 'रद्द करें'}
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSaveEdit}
                iconName="Check"
                iconPosition="left"
              >
                {currentLanguage === 'en' ? 'Save Changes' : 'परिवर्तन सेव करें'}
              </Button>
            </div>
          </div>
        ) : (
          <div 
            className="bg-background border border-border rounded-md p-6 min-h-96 font-mono text-sm leading-relaxed whitespace-pre-wrap"
            style={{ fontFamily: 'monospace' }}
          >
            {editableContent || currentContent?.[previewLanguage] || currentContent?.en}
          </div>
        )}
      </div>
      {/* Action Buttons */}
      {!isEditing && (
        <div className="border-t border-border p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              onClick={() => onExport('pdf')}
              iconName="Download"
              iconPosition="left"
              className="flex-1"
            >
              {currentLanguage === 'en' ? 'Download PDF' : 'PDF डाउनलोड करें'}
            </Button>
            
            <Button
              variant="outline"
              onClick={() => onExport('email')}
              iconName="Mail"
              iconPosition="left"
              className="flex-1"
            >
              {currentLanguage === 'en' ? 'Send Email' : 'ईमेल भेजें'}
            </Button>
            
            <Button
              variant="outline"
              onClick={() => onExport('whatsapp')}
              iconName="MessageCircle"
              iconPosition="left"
              className="flex-1"
            >
              {currentLanguage === 'en' ? 'Share WhatsApp' : 'WhatsApp साझा करें'}
            </Button>
            
            <Button
              variant="ghost"
              onClick={onSave}
              iconName="Save"
              iconPosition="left"
            >
              {currentLanguage === 'en' ? 'Save Draft' : 'मसौदा सेव करें'}
            </Button>
          </div>
          
          <div className="mt-4 p-3 bg-muted/50 rounded-md">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={14} className="text-primary" />
              <span className="text-xs font-medium text-foreground">
                {currentLanguage === 'en' ? 'Document Information' : 'दस्तावेज़ जानकारी'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
              <div>
                <span className="font-medium">
                  {currentLanguage === 'en' ? 'Generated:' : 'बनाया गया:'}
                </span>
                <span className="ml-1">{new Date()?.toLocaleDateString(currentLanguage === 'en' ? 'en-IN' : 'hi-IN')}</span>
              </div>
              <div>
                <span className="font-medium">
                  {currentLanguage === 'en' ? 'Language:' : 'भाषा:'}
                </span>
                <span className="ml-1">{previewLanguage === 'en' ? 'English' : 'हिन्दी'}</span>
              </div>
              <div>
                <span className="font-medium">
                  {currentLanguage === 'en' ? 'Type:' : 'प्रकार:'}
                </span>
                <span className="ml-1">{getDocumentTitle()}</span>
              </div>
              <div>
                <span className="font-medium">
                  {currentLanguage === 'en' ? 'Status:' : 'स्थिति:'}
                </span>
                <span className="ml-1 text-warning">
                  {currentLanguage === 'en' ? 'Draft' : 'मसौदा'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentPreview;