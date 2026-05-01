import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProfileSettings = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [profileData, setProfileData] = useState({
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    location: 'mumbai',
    language: 'en',
    notifications: {
      email: true,
      sms: false,
      push: true
    },
    privacy: {
      dataSharing: false,
      analytics: true,
      marketing: false
    }
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const locationOptions = [
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'chennai', label: 'Chennai' },
    { value: 'kolkata', label: 'Kolkata' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'pune', label: 'Pune' },
    { value: 'ahmedabad', label: 'Ahmedabad' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'हिन्दी (Hindi)' }
  ];

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedChange = (section, field, value) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev?.[section],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    // Save profile data
    localStorage.setItem('userData', JSON.stringify(profileData));
    if (profileData?.language !== currentLanguage) {
      localStorage.setItem('language', profileData?.language);
      window.dispatchEvent(new CustomEvent('languageChange', { 
        detail: { language: profileData.language } 
      }));
    }
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    // Delete account logic
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    window.location.href = '/home-landing';
  };

  const handleExportData = () => {
    // Export user data
    const dataToExport = {
      profile: profileData,
      exportDate: new Date()?.toISOString(),
      cases: [], // Would include actual case data
      drafts: [] // Would include actual draft data
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nyaysetu-data-export.json';
    a?.click();
    URL.revokeObjectURL(url);
  };

  const labels = {
    en: {
      profileSettings: 'Profile Settings',
      personalInfo: 'Personal Information',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location',
      language: 'Preferred Language',
      notifications: 'Notification Preferences',
      emailNotifications: 'Email Notifications',
      smsNotifications: 'SMS Notifications',
      pushNotifications: 'Push Notifications',
      privacy: 'Privacy & Data',
      dataSharing: 'Allow data sharing for AI improvement',
      analytics: 'Allow usage analytics',
      marketing: 'Receive marketing communications',
      dataManagement: 'Data Management',
      exportData: 'Export My Data',
      deleteAccount: 'Delete Account',
      edit: 'Edit',
      save: 'Save Changes',
      cancel: 'Cancel',
      confirmDelete: 'Are you sure you want to delete your account?',
      deleteWarning: 'This action cannot be undone. All your data will be permanently deleted.',
      confirmDeleteButton: 'Yes, Delete Account',
      dpdpCompliance: 'DPDP Act 2023 Compliance',
      dataRights: 'Your data rights are protected under the Digital Personal Data Protection Act 2023.',
      lastUpdated: 'Last updated: October 14, 2025'
    },
    hi: {
      profileSettings: 'प्रोफ़ाइल सेटिंग्स',
      personalInfo: 'व्यक्तिगत जानकारी',
      name: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फ़ोन नंबर',
      location: 'स्थान',
      language: 'पसंदीदा भाषा',
      notifications: 'अधिसूचना प्राथमिकताएं',
      emailNotifications: 'ईमेल अधिसूचनाएं',
      smsNotifications: 'एसएमएस अधिसूचनाएं',
      pushNotifications: 'पुश अधिसूचनाएं',
      privacy: 'गोपनीयता और डेटा',
      dataSharing: 'एआई सुधार के लिए डेटा साझाकरण की अनुमति दें',
      analytics: 'उपयोग विश्लेषण की अनुमति दें',
      marketing: 'मार्केटिंग संचार प्राप्त करें',
      dataManagement: 'डेटा प्रबंधन',
      exportData: 'मेरा डेटा निर्यात करें',
      deleteAccount: 'खाता हटाएं',
      edit: 'संपादित करें',
      save: 'परिवर्तन सहेजें',
      cancel: 'रद्द करें',
      confirmDelete: 'क्या आप वाकई अपना खाता हटाना चाहते हैं?',
      deleteWarning: 'यह क्रिया पूर्ववत नहीं की जा सकती। आपका सारा डेटा स्थायी रूप से हटा दिया जाएगा।',
      confirmDeleteButton: 'हां, खाता हटाएं',
      dpdpCompliance: 'डीपीडीपी अधिनियम 2023 अनुपालन',
      dataRights: 'आपके डेटा अधिकार डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम 2023 के तहत सुरक्षित हैं।',
      lastUpdated: 'अंतिम अपडेट: 14 अक्टूबर, 2025'
    }
  };

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">
            {labels?.[currentLanguage]?.personalInfo}
          </h3>
          {!isEditing ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
              iconName="Edit"
              iconPosition="left"
            >
              {labels?.[currentLanguage]?.edit}
            </Button>
          ) : (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                {labels?.[currentLanguage]?.cancel}
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSave}
              >
                {labels?.[currentLanguage]?.save}
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={labels?.[currentLanguage]?.name}
            type="text"
            value={profileData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            disabled={!isEditing}
          />
          <Input
            label={labels?.[currentLanguage]?.email}
            type="email"
            value={profileData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            disabled={!isEditing}
          />
          <Input
            label={labels?.[currentLanguage]?.phone}
            type="tel"
            value={profileData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            disabled={!isEditing}
          />
          <Select
            label={labels?.[currentLanguage]?.location}
            options={locationOptions}
            value={profileData?.location}
            onChange={(value) => handleInputChange('location', value)}
            disabled={!isEditing}
          />
          <Select
            label={labels?.[currentLanguage]?.language}
            options={languageOptions}
            value={profileData?.language}
            onChange={(value) => handleInputChange('language', value)}
            disabled={!isEditing}
            className="md:col-span-2"
          />
        </div>
      </div>
      {/* Notification Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {labels?.[currentLanguage]?.notifications}
        </h3>
        <div className="space-y-4">
          <Checkbox
            label={labels?.[currentLanguage]?.emailNotifications}
            checked={profileData?.notifications?.email}
            onChange={(e) => handleNestedChange('notifications', 'email', e?.target?.checked)}
          />
          <Checkbox
            label={labels?.[currentLanguage]?.smsNotifications}
            checked={profileData?.notifications?.sms}
            onChange={(e) => handleNestedChange('notifications', 'sms', e?.target?.checked)}
          />
          <Checkbox
            label={labels?.[currentLanguage]?.pushNotifications}
            checked={profileData?.notifications?.push}
            onChange={(e) => handleNestedChange('notifications', 'push', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Privacy Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {labels?.[currentLanguage]?.privacy}
        </h3>
        <div className="space-y-4">
          <Checkbox
            label={labels?.[currentLanguage]?.dataSharing}
            description="Help improve our AI by allowing anonymous data analysis"
            checked={profileData?.privacy?.dataSharing}
            onChange={(e) => handleNestedChange('privacy', 'dataSharing', e?.target?.checked)}
          />
          <Checkbox
            label={labels?.[currentLanguage]?.analytics}
            description="Allow us to collect usage statistics to improve the platform"
            checked={profileData?.privacy?.analytics}
            onChange={(e) => handleNestedChange('privacy', 'analytics', e?.target?.checked)}
          />
          <Checkbox
            label={labels?.[currentLanguage]?.marketing}
            description="Receive updates about new features and legal insights"
            checked={profileData?.privacy?.marketing}
            onChange={(e) => handleNestedChange('privacy', 'marketing', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Data Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {labels?.[currentLanguage]?.dataManagement}
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <h4 className="font-medium text-foreground">{labels?.[currentLanguage]?.exportData}</h4>
              <p className="text-sm text-muted-foreground">Download all your data in JSON format</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportData}
              iconName="Download"
              iconPosition="left"
            >
              {labels?.[currentLanguage]?.exportData}
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5">
            <div>
              <h4 className="font-medium text-foreground">{labels?.[currentLanguage]?.deleteAccount}</h4>
              <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteConfirm(true)}
              iconName="Trash2"
              iconPosition="left"
            >
              {labels?.[currentLanguage]?.deleteAccount}
            </Button>
          </div>
        </div>
      </div>
      {/* DPDP Compliance */}
      <div className="bg-success/5 border border-success/20 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-success mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {labels?.[currentLanguage]?.dpdpCompliance}
            </h3>
            <p className="text-sm text-muted-foreground mb-2">
              {labels?.[currentLanguage]?.dataRights}
            </p>
            <p className="text-xs text-muted-foreground">
              {labels?.[currentLanguage]?.lastUpdated}
            </p>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="AlertTriangle" size={24} className="text-destructive" />
              <h3 className="text-lg font-semibold text-foreground">
                {labels?.[currentLanguage]?.confirmDelete}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              {labels?.[currentLanguage]?.deleteWarning}
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1"
              >
                {labels?.[currentLanguage]?.cancel}
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteAccount}
                className="flex-1"
              >
                {labels?.[currentLanguage]?.confirmDeleteButton}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileSettings;