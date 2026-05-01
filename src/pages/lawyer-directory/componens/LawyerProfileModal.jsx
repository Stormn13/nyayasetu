import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LawyerProfileModal = ({ lawyer, isOpen, onClose, onContact, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('overview');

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
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const labels = {
    en: {
      profile: 'Lawyer Profile',
      overview: 'Overview',
      education: 'Education & Credentials',
      reviews: 'Reviews',
      contact: 'Contact Information',
      experience: 'Experience',
      years: 'years',
      rating: 'Rating',
      consultationFee: 'Consultation Fee',
      availableNow: 'Available Now',
      offline: 'Offline',
      specializations: 'Specializations',
      languages: 'Languages',
      barRegistration: 'Bar Registration',
      education: 'Education',
      achievements: 'Achievements',
      clientReviews: 'Client Reviews',
      contactLawyer: 'Contact Lawyer',
      bookConsultation: 'Book Consultation',
      comingSoon: 'Coming Soon',
      close: 'Close',
      location: 'Location',
      practiceAreas: 'Practice Areas',
      about: 'About',
      successRate: 'Success Rate',
      casesHandled: 'Cases Handled',
      responseTime: 'Response Time',
      consultationMethods: 'Consultation Methods'
    },
    hi: {
      profile: 'वकील प्रोफ़ाइल',
      overview: 'अवलोकन',
      education: 'शिक्षा और प्रमाण पत्र',
      reviews: 'समीक्षाएं',
      contact: 'संपर्क जानकारी',
      experience: 'अनुभव',
      years: 'साल',
      rating: 'रेटिंग',
      consultationFee: 'परामर्श शुल्क',
      availableNow: 'अभी उपलब्ध',
      offline: 'ऑफलाइन',
      specializations: 'विशेषज्ञताएं',
      languages: 'भाषाएं',
      barRegistration: 'बार पंजीकरण',
      education: 'शिक्षा',
      achievements: 'उपलब्धियां',
      clientReviews: 'ग्राहक समीक्षाएं',
      contactLawyer: 'वकील से संपर्क करें',
      bookConsultation: 'परामर्श बुक करें',
      comingSoon: 'जल्द आ रहा है',
      close: 'बंद करें',
      location: 'स्थान',
      practiceAreas: 'अभ्यास क्षेत्र',
      about: 'के बारे में',
      successRate: 'सफलता दर',
      casesHandled: 'संभाले गए मामले',
      responseTime: 'प्रतिक्रिया समय',
      consultationMethods: 'परामर्श विधियां'
    }
  };

  if (!isOpen || !lawyer) return null;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="Star" size={16} className="text-warning fill-current opacity-50" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={16} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  const tabs = [
    { id: 'overview', label: labels?.[currentLanguage]?.overview, icon: 'User' },
    { id: 'education', label: labels?.[currentLanguage]?.education, icon: 'GraduationCap' },
    { id: 'reviews', label: labels?.[currentLanguage]?.reviews, icon: 'MessageSquare' },
    { id: 'contact', label: labels?.[currentLanguage]?.contact, icon: 'Phone' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-soft-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {labels?.[currentLanguage]?.profile}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row max-h-[calc(90vh-80px)]">
          {/* Sidebar */}
          <div className="lg:w-80 border-b lg:border-b-0 lg:border-r border-border p-6">
            {/* Lawyer Info */}
            <div className="text-center mb-6">
              <div className="relative mx-auto w-24 h-24 mb-4">
                <div className="w-full h-full rounded-full overflow-hidden bg-muted">
                  <Image
                    src={lawyer?.avatar}
                    alt={lawyer?.avatarAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-card ${
                  lawyer?.isAvailable ? 'bg-success' : 'bg-muted-foreground'
                }`} />
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-1">
                {lawyer?.name?.[currentLanguage]}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3">
                {lawyer?.categoryLabel?.[currentLanguage]}
              </p>

              {/* Rating */}
              <div className="flex items-center justify-center space-x-1 mb-4">
                <div className="flex items-center space-x-0.5">
                  {renderStars(lawyer?.rating)}
                </div>
                <span className="text-sm font-medium text-foreground ml-2">
                  {lawyer?.rating} ({lawyer?.reviewCount || 0} reviews)
                </span>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-lg font-semibold text-foreground">{lawyer?.experience}</p>
                  <p className="text-xs text-muted-foreground">{labels?.[currentLanguage]?.years}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-lg font-semibold text-foreground">₹{lawyer?.consultationFee?.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground">Fee</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                variant="default"
                fullWidth
                onClick={() => onContact(lawyer)}
                disabled={!lawyer?.isAvailable}
              >
                <Icon name="MessageCircle" size={16} className="mr-2" />
                {labels?.[currentLanguage]?.contactLawyer}
              </Button>
              <Button
                variant="outline"
                fullWidth
                disabled
              >
                <Icon name="Calendar" size={16} className="mr-2" />
                {labels?.[currentLanguage]?.bookConsultation} - {labels?.[currentLanguage]?.comingSoon}
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-border">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-smooth ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span className="hidden sm:inline">{tab?.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* About */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">{labels?.[currentLanguage]?.about}</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {lawyer?.about?.[currentLanguage]}
                    </p>
                  </div>

                  {/* Specializations */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">{labels?.[currentLanguage]?.specializations}</h4>
                    <div className="flex flex-wrap gap-2">
                      {lawyer?.specializations?.map((spec, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                        >
                          {spec?.[currentLanguage]}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Key Metrics</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-muted/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-success">{lawyer?.successRate || '85%'}</p>
                        <p className="text-sm text-muted-foreground">{labels?.[currentLanguage]?.successRate}</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-primary">{lawyer?.casesHandled || '150+'}</p>
                        <p className="text-sm text-muted-foreground">{labels?.[currentLanguage]?.casesHandled}</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg text-center">
                        <p className="text-2xl font-bold text-accent">{lawyer?.responseTime || '2h'}</p>
                        <p className="text-sm text-muted-foreground">{labels?.[currentLanguage]?.responseTime}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-6">
                  {/* Education */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">{labels?.[currentLanguage]?.education}</h4>
                    <div className="space-y-3">
                      {lawyer?.education?.map((edu, index) => (
                        <div key={index} className="p-4 bg-muted/50 rounded-lg">
                          <h5 className="font-medium text-foreground">{edu?.degree?.[currentLanguage]}</h5>
                          <p className="text-sm text-muted-foreground">{edu?.institution?.[currentLanguage]}</p>
                          <p className="text-xs text-muted-foreground">{edu?.year}</p>
                        </div>
                      )) || (
                        <p className="text-muted-foreground">Education information not available</p>
                      )}
                    </div>
                  </div>

                  {/* Bar Registration */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">{labels?.[currentLanguage]?.barRegistration}</h4>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-foreground">{lawyer?.barRegistration || 'Delhi Bar Council - Reg. No. DL/2015/12345'}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">{labels?.[currentLanguage]?.clientReviews}</h4>
                  <div className="space-y-4">
                    {/* Mock Reviews */}
                    {[1, 2, 3]?.map((review) => (
                      <div key={review} className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex items-center space-x-0.5">
                            {renderStars(5)}
                          </div>
                          <span className="text-sm font-medium text-foreground">Anonymous Client</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {currentLanguage === 'en' 
                            ? "Excellent legal advice and professional service. Highly recommended for contract disputes."
                            : "उत्कृष्ट कानूनी सलाह और पेशेवर सेवा। अनुबंध विवादों के लिए अत्यधिक अनुशंसित।"
                          }
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-6">
                  {/* Contact Information */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">{labels?.[currentLanguage]?.contact}</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Icon name="MapPin" size={16} className="text-muted-foreground" />
                        <span className="text-foreground">{lawyer?.location?.[currentLanguage]}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="Globe" size={16} className="text-muted-foreground" />
                        <span className="text-foreground">{lawyer?.languages?.[currentLanguage]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Consultation Methods */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">{labels?.[currentLanguage]?.consultationMethods}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-3 bg-muted/50 rounded-lg text-center">
                        <Icon name="Users" size={24} className="mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium text-foreground">In-Person</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg text-center">
                        <Icon name="Video" size={24} className="mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium text-foreground">Video Call</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg text-center">
                        <Icon name="Phone" size={24} className="mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium text-foreground">Phone Call</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerProfileModal;