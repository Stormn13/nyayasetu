import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const JurisdictionSelector = ({ onSelect, selectedJurisdiction, currentLanguage }) => {
  const jurisdictions = [
    { value: 'delhi', label: { en: 'Delhi', hi: 'दिल्ली' } },
    { value: 'mumbai', label: { en: 'Mumbai', hi: 'मुंबई' } },
    { value: 'bangalore', label: { en: 'Bangalore', hi: 'बैंगलोर' } },
    { value: 'chennai', label: { en: 'Chennai', hi: 'चेन्नई' } },
    { value: 'kolkata', label: { en: 'Kolkata', hi: 'कोलकाता' } },
    { value: 'hyderabad', label: { en: 'Hyderabad', hi: 'हैदराबाद' } },
    { value: 'pune', label: { en: 'Pune', hi: 'पुणे' } },
    { value: 'ahmedabad', label: { en: 'Ahmedabad', hi: 'अहमदाबाद' } },
    { value: 'jaipur', label: { en: 'Jaipur', hi: 'जयपुर' } },
    { value: 'lucknow', label: { en: 'Lucknow', hi: 'लखनऊ' } }
  ];

  const jurisdictionOptions = jurisdictions?.map(jurisdiction => ({
    value: jurisdiction?.value,
    label: jurisdiction?.label?.[currentLanguage]
  }));

  const handleJurisdictionChange = (value) => {
    const selected = jurisdictions?.find(j => j?.value === value);
    onSelect(selected);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="MapPin" size={20} className="text-primary" />
        <p className="text-sm font-medium text-foreground">
          {currentLanguage === 'en' ?'Please select your city/jurisdiction:' :'कृपया अपना शहर/क्षेत्राधिकार चुनें:'
          }
        </p>
      </div>

      <Select
        label={currentLanguage === 'en' ? 'City/Jurisdiction' : 'शहर/क्षेत्राधिकार'}
        placeholder={currentLanguage === 'en' ? 'Select your city' : 'अपना शहर चुनें'}
        options={jurisdictionOptions}
        value={selectedJurisdiction?.value || ''}
        onChange={handleJurisdictionChange}
        searchable
        className="max-w-md"
      />

      <div className="bg-muted/50 border border-border rounded-lg p-3 mt-4">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-xs text-muted-foreground">
            {currentLanguage === 'en' ?'Jurisdiction helps us provide accurate legal guidance based on local laws and court procedures.' :'क्षेत्राधिकार हमें स्थानीय कानूनों और न्यायालय प्रक्रियाओं के आधार पर सटीक कानूनी मार्गदर्शन प्रदान करने में मदद करता है।'
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default JurisdictionSelector;