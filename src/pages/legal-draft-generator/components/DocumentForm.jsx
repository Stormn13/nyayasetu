import React, { useState, useEffect } from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DocumentForm = ({ documentType, formData, onFormDataChange, onGenerate, isGenerating, className = '' }) => {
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

  const stateOptions = [
    { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
    { value: 'assam', label: 'Assam' },
    { value: 'bihar', label: 'Bihar' },
    { value: 'chhattisgarh', label: 'Chhattisgarh' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'gujarat', label: 'Gujarat' },
    { value: 'haryana', label: 'Haryana' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'kerala', label: 'Kerala' },
    { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'punjab', label: 'Punjab' },
    { value: 'rajasthan', label: 'Rajasthan' },
    { value: 'tamil-nadu', label: 'Tamil Nadu' },
    { value: 'telangana', label: 'Telangana' },
    { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
    { value: 'west-bengal', label: 'West Bengal' }
  ];

  const urgencyOptions = [
    { 
      value: 'immediate', 
      label: currentLanguage === 'en' ? 'Immediate (24 hours)' : 'तत्काल (24 घंटे)' 
    },
    { 
      value: 'urgent', 
      label: currentLanguage === 'en' ? 'Urgent (7 days)' : 'अत्यावश्यक (7 दिन)' 
    },
    { 
      value: 'normal', 
      label: currentLanguage === 'en' ? 'Normal (15 days)' : 'सामान्य (15 दिन)' 
    },
    { 
      value: 'standard', 
      label: currentLanguage === 'en' ? 'Standard (30 days)' : 'मानक (30 दिन)' 
    }
  ];

  const handleInputChange = (field, value) => {
    onFormDataChange({
      ...formData,
      [field]: value
    });
  };

  const getFormFields = () => {
    const commonFields = (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={currentLanguage === 'en' ? 'Your Full Name' : 'आपका पूरा नाम'}
            type="text"
            placeholder={currentLanguage === 'en' ? 'Enter your full name' : 'अपना पूरा नाम दर्ज करें'}
            value={formData?.senderName || ''}
            onChange={(e) => handleInputChange('senderName', e?.target?.value)}
            required
          />
          <Input
            label={currentLanguage === 'en' ? 'Your Email' : 'आपका ईमेल'}
            type="email"
            placeholder={currentLanguage === 'en' ? 'your.email@example.com' : 'आपका.ईमेल@उदाहरण.com'}
            value={formData?.senderEmail || ''}
            onChange={(e) => handleInputChange('senderEmail', e?.target?.value)}
            required
          />
        </div>

        <Input
          label={currentLanguage === 'en' ? 'Your Address' : 'आपका पता'}
          type="text"
          placeholder={currentLanguage === 'en' ? 'Complete address with pincode' : 'पिनकोड के साथ पूरा पता'}
          value={formData?.senderAddress || ''}
          onChange={(e) => handleInputChange('senderAddress', e?.target?.value)}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={currentLanguage === 'en' ? 'Recipient Name' : 'प्राप्तकर्ता का नाम'}
            type="text"
            placeholder={currentLanguage === 'en' ? 'Name of person/organization' : 'व्यक्ति/संगठन का नाम'}
            value={formData?.recipientName || ''}
            onChange={(e) => handleInputChange('recipientName', e?.target?.value)}
            required
          />
          <Input
            label={currentLanguage === 'en' ? 'Recipient Email' : 'प्राप्तकर्ता का ईमेल'}
            type="email"
            placeholder={currentLanguage === 'en' ? 'recipient@example.com' : 'प्राप्तकर्ता@उदाहरण.com'}
            value={formData?.recipientEmail || ''}
            onChange={(e) => handleInputChange('recipientEmail', e?.target?.value)}
          />
        </div>

        <Input
          label={currentLanguage === 'en' ? 'Recipient Address' : 'प्राप्तकर्ता का पता'}
          type="text"
          placeholder={currentLanguage === 'en' ? 'Complete address of recipient' : 'प्राप्तकर्ता का पूरा पता'}
          value={formData?.recipientAddress || ''}
          onChange={(e) => handleInputChange('recipientAddress', e?.target?.value)}
          required
        />

        <Select
          label={currentLanguage === 'en' ? 'State/UT' : 'राज्य/केंद्र शासित प्रदेश'}
          options={stateOptions}
          value={formData?.state || ''}
          onChange={(value) => handleInputChange('state', value)}
          placeholder={currentLanguage === 'en' ? 'Select your state' : 'अपना राज्य चुनें'}
          required
        />
      </>
    );

    switch (documentType) {
      case 'legal-notice':
        return (
          <>
            {commonFields}
            <Input
              label={currentLanguage === 'en' ? 'Subject of Notice' : 'नोटिस का विषय'}
              type="text"
              placeholder={currentLanguage === 'en' ? 'Brief subject line' : 'संक्षिप्त विषय पंक्ति'}
              value={formData?.subject || ''}
              onChange={(e) => handleInputChange('subject', e?.target?.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Describe the Issue' : 'समस्या का वर्णन करें'}
              </label>
              <textarea
                className="w-full min-h-32 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Provide detailed description of the legal issue...' : 'कानूनी समस्या का विस्तृत विवरण प्रदान करें...'}
                value={formData?.issueDescription || ''}
                onChange={(e) => handleInputChange('issueDescription', e?.target?.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Demanded Action' : 'मांगी गई कार्रवाई'}
              </label>
              <textarea
                className="w-full min-h-24 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'What action do you want the recipient to take?' : 'आप चाहते हैं कि प्राप्तकर्ता क्या कार्रवाई करे?'}
                value={formData?.demandedAction || ''}
                onChange={(e) => handleInputChange('demandedAction', e?.target?.value)}
                required
              />
            </div>
            <Select
              label={currentLanguage === 'en' ? 'Response Time' : 'प्रतिक्रिया समय'}
              options={urgencyOptions}
              value={formData?.urgency || ''}
              onChange={(value) => handleInputChange('urgency', value)}
              placeholder={currentLanguage === 'en' ? 'Select response timeframe' : 'प्रतिक्रिया समयसीमा चुनें'}
              required
            />
          </>
        );

      case 'complaint':
        return (
          <>
            {commonFields}
            <Input
              label={currentLanguage === 'en' ? 'Complaint Subject' : 'शिकायत का विषय'}
              type="text"
              placeholder={currentLanguage === 'en' ? 'Main subject of complaint' : 'शिकायत का मुख्य विषय'}
              value={formData?.subject || ''}
              onChange={(e) => handleInputChange('subject', e?.target?.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Detailed Complaint' : 'विस्तृत शिकायत'}
              </label>
              <textarea
                className="w-full min-h-40 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Provide complete details of your complaint with dates, amounts, and specific incidents...' : 'तारीखों, राशि और विशिष्ट घटनाओं के साथ अपनी शिकायत का पूरा विवरण प्रदान करें...'}
                value={formData?.complaintDetails || ''}
                onChange={(e) => handleInputChange('complaintDetails', e?.target?.value)}
                required
              />
            </div>
            <Input
              label={currentLanguage === 'en' ? 'Financial Loss (if any)' : 'वित्तीय हानि (यदि कोई हो)'}
              type="text"
              placeholder={currentLanguage === 'en' ? '₹ Amount of loss/damage' : '₹ हानि/नुकसान की राशि'}
              value={formData?.financialLoss || ''}
              onChange={(e) => handleInputChange('financialLoss', e?.target?.value)}
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Relief Sought' : 'मांगा गया समाधान'}
              </label>
              <textarea
                className="w-full min-h-24 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'What resolution or compensation do you seek?' : 'आप क्या समाधान या मुआवजा चाहते हैं?'}
                value={formData?.reliefSought || ''}
                onChange={(e) => handleInputChange('reliefSought', e?.target?.value)}
                required
              />
            </div>
          </>
        );

      case 'copyright-takedown':
        return (
          <>
            {commonFields}
            <Input
              label={currentLanguage === 'en' ? 'Copyrighted Work Title' : 'कॉपीराइट कार्य का शीर्षक'}
              type="text"
              placeholder={currentLanguage === 'en' ? 'Title of your original work' : 'आपके मूल कार्य का शीर्षक'}
              value={formData?.workTitle || ''}
              onChange={(e) => handleInputChange('workTitle', e?.target?.value)}
              required
            />
            <Input
              label={currentLanguage === 'en' ? 'Original Work URL' : 'मूल कार्य URL'}
              type="url"
              placeholder={currentLanguage === 'en' ? 'https://your-original-work.com' : 'https://आपका-मूल-कार्य.com'}
              value={formData?.originalUrl || ''}
              onChange={(e) => handleInputChange('originalUrl', e?.target?.value)}
              required
            />
            <Input
              label={currentLanguage === 'en' ? 'Infringing Content URL' : 'उल्लंघनकारी सामग्री URL'}
              type="url"
              placeholder={currentLanguage === 'en' ? 'https://infringing-content.com' : 'https://उल्लंघनकारी-सामग्री.com'}
              value={formData?.infringingUrl || ''}
              onChange={(e) => handleInputChange('infringingUrl', e?.target?.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Description of Infringement' : 'उल्लंघन का विवरण'}
              </label>
              <textarea
                className="w-full min-h-32 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Describe how your copyrighted work is being used without permission...' : 'वर्णन करें कि आपका कॉपीराइट कार्य बिना अनुमति कैसे उपयोग किया जा रहा है...'}
                value={formData?.infringementDescription || ''}
                onChange={(e) => handleInputChange('infringementDescription', e?.target?.value)}
                required
              />
            </div>
            <Checkbox
              label={currentLanguage === 'en' ? 'I have a good faith belief that the use is not authorized' : 'मेरा सद्भावनापूर्ण विश्वास है कि उपयोग अधिकृत नहीं है'}
              checked={formData?.goodFaithBelief || false}
              onChange={(e) => handleInputChange('goodFaithBelief', e?.target?.checked)}
            />
          </>
        );

      case 'demand-letter':
        return (
          <>
            {commonFields}
            <Input
              label={currentLanguage === 'en' ? 'Amount Owed' : 'बकाया राशि'}
              type="text"
              placeholder={currentLanguage === 'en' ? '₹ 50,000' : '₹ 50,000'}
              value={formData?.amountOwed || ''}
              onChange={(e) => handleInputChange('amountOwed', e?.target?.value)}
              required
            />
            <Input
              label={currentLanguage === 'en' ? 'Due Date' : 'देय तिथि'}
              type="date"
              value={formData?.dueDate || ''}
              onChange={(e) => handleInputChange('dueDate', e?.target?.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Reason for Demand' : 'मांग का कारण'}
              </label>
              <textarea
                className="w-full min-h-32 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Explain the basis for your demand (contract, invoice, agreement, etc.)...' : 'अपनी मांग का आधार समझाएं (अनुबंध, चालान, समझौता, आदि)...'}
                value={formData?.demandReason || ''}
                onChange={(e) => handleInputChange('demandReason', e?.target?.value)}
                required
              />
            </div>
            <Select
              label={currentLanguage === 'en' ? 'Payment Deadline' : 'भुगतान की समय सीमा'}
              options={urgencyOptions}
              value={formData?.paymentDeadline || ''}
              onChange={(value) => handleInputChange('paymentDeadline', value)}
              placeholder={currentLanguage === 'en' ? 'Select payment timeframe' : 'भुगतान समयसीमा चुनें'}
              required
            />
          </>
        );

      case 'cease-desist':
        return (
          <>
            {commonFields}
            <Input
              label={currentLanguage === 'en' ? 'Harmful Activity' : 'हानिकारक गतिविधि'}
              type="text"
              placeholder={currentLanguage === 'en' ? 'Brief description of the activity to stop' : 'रोकी जाने वाली गतिविधि का संक्षिप्त विवरण'}
              value={formData?.harmfulActivity || ''}
              onChange={(e) => handleInputChange('harmfulActivity', e?.target?.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Detailed Description' : 'विस्तृत विवरण'}
              </label>
              <textarea
                className="w-full min-h-32 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Provide specific details about the harmful activity, including dates and evidence...' : 'हानिकारक गतिविधि के बारे में विशिष्ट विवरण प्रदान करें, जिसमें तारीखें और सबूत शामिल हैं...'}
                value={formData?.activityDescription || ''}
                onChange={(e) => handleInputChange('activityDescription', e?.target?.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Legal Basis' : 'कानूनी आधार'}
              </label>
              <textarea
                className="w-full min-h-24 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Explain why the activity is illegal or harmful...' : 'समझाएं कि गतिविधि क्यों अवैध या हानिकारक है...'}
                value={formData?.legalBasis || ''}
                onChange={(e) => handleInputChange('legalBasis', e?.target?.value)}
                required
              />
            </div>
            <Select
              label={currentLanguage === 'en' ? 'Compliance Deadline' : 'अनुपालन की समय सीमा'}
              options={urgencyOptions}
              value={formData?.complianceDeadline || ''}
              onChange={(value) => handleInputChange('complianceDeadline', value)}
              placeholder={currentLanguage === 'en' ? 'Select compliance timeframe' : 'अनुपालन समयसीमा चुनें'}
              required
            />
          </>
        );

      case 'agreement-draft':
        return (
          <>
            {commonFields}
            <Input
              label={currentLanguage === 'en' ? 'Agreement Title' : 'समझौते का शीर्षक'}
              type="text"
              placeholder={currentLanguage === 'en' ? 'Service Agreement, Rental Contract, etc.' : 'सेवा समझौता, किराया अनुबंध, आदि'}
              value={formData?.agreementTitle || ''}
              onChange={(e) => handleInputChange('agreementTitle', e?.target?.value)}
              required
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                {currentLanguage === 'en' ? 'Agreement Terms' : 'समझौते की शर्तें'}
              </label>
              <textarea
                className="w-full min-h-40 p-3 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder={currentLanguage === 'en' ? 'Describe the key terms, obligations, and conditions of the agreement...' : 'समझौते की मुख्य शर्तों, दायित्वों और स्थितियों का वर्णन करें...'}
                value={formData?.agreementTerms || ''}
                onChange={(e) => handleInputChange('agreementTerms', e?.target?.value)}
                required
              />
            </div>
            <Input
              label={currentLanguage === 'en' ? 'Duration/Validity' : 'अवधि/वैधता'}
              type="text"
              placeholder={currentLanguage === 'en' ? '1 year, 6 months, etc.' : '1 साल, 6 महीने, आदि'}
              value={formData?.duration || ''}
              onChange={(e) => handleInputChange('duration', e?.target?.value)}
              required
            />
            <Input
              label={currentLanguage === 'en' ? 'Consideration/Payment' : 'प्रतिफल/भुगतान'}
              type="text"
              placeholder={currentLanguage === 'en' ? '₹ Amount or other consideration' : '₹ राशि या अन्य प्रतिफल'}
              value={formData?.consideration || ''}
              onChange={(e) => handleInputChange('consideration', e?.target?.value)}
              required
            />
          </>
        );

      default:
        return commonFields;
    }
  };

  const isFormValid = () => {
    const requiredFields = ['senderName', 'senderEmail', 'senderAddress', 'recipientName', 'recipientAddress', 'state'];
    
    switch (documentType) {
      case 'legal-notice': requiredFields?.push('subject', 'issueDescription', 'demandedAction', 'urgency');
        break;
      case 'complaint': requiredFields?.push('subject', 'complaintDetails', 'reliefSought');
        break;
      case 'copyright-takedown':
        requiredFields?.push('workTitle', 'originalUrl', 'infringingUrl', 'infringementDescription');
        break;
      case 'demand-letter':
        requiredFields?.push('amountOwed', 'dueDate', 'demandReason', 'paymentDeadline');
        break;
      case 'cease-desist': requiredFields?.push('harmfulActivity', 'activityDescription', 'legalBasis', 'complianceDeadline');
        break;
      case 'agreement-draft': requiredFields?.push('agreementTitle', 'agreementTerms', 'duration', 'consideration');
        break;
    }

    return requiredFields?.every(field => formData?.[field] && formData?.[field]?.trim() !== '');
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {currentLanguage === 'en' ? 'Document Details' : 'दस्तावेज़ विवरण'}
        </h3>
        <p className="text-sm text-muted-foreground">
          {currentLanguage === 'en' ?'Fill in the required information to generate your legal document' :'अपना कानूनी दस्तावेज़ बनाने के लिए आवश्यक जानकारी भरें'
          }
        </p>
      </div>

      <form className="space-y-6">
        {getFormFields()}
        
        <div className="pt-6 border-t border-border">
          <Button
            onClick={onGenerate}
            disabled={!isFormValid() || isGenerating}
            loading={isGenerating}
            iconName="FileText"
            iconPosition="left"
            className="w-full"
          >
            {isGenerating 
              ? (currentLanguage === 'en' ? 'Generating Document...' : 'दस्तावेज़ तैयार कर रहे हैं...')
              : (currentLanguage === 'en' ? 'Generate Document' : 'दस्तावेज़ बनाएं')
            }
          </Button>
          
          {!isFormValid() && (
            <p className="text-sm text-muted-foreground mt-2 text-center">
              {currentLanguage === 'en' ?'Please fill in all required fields to generate the document' :'दस्तावेज़ बनाने के लिए कृपया सभी आवश्यक फ़ील्ड भरें'
              }
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default DocumentForm;