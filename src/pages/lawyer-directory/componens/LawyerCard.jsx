import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LawyerCard = ({ lawyer, onViewProfile, onContact, className = '' }) => {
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

  const labels = {
    en: {
      experience: 'Experience',
      years: 'years',
      rating: 'Rating',
      consultationFee: 'Consultation Fee',
      availableNow: 'Available Now',
      offline: 'Offline',
      viewProfile: 'View Profile',
      contact: 'Contact',
      bookConsultation: 'Book Consultation',
      comingSoon: 'Coming Soon',
      languages: 'Languages',
      specializations: 'Specializations'
    },
    hi: {
      experience: 'अनुभव',
      years: 'साल',
      rating: 'रेटिंग',
      consultationFee: 'परामर्श शुल्क',
      availableNow: 'अभी उपलब्ध',
      offline: 'ऑफलाइन',
      viewProfile: 'प्रोफ़ाइल देखें',
      contact: 'संपर्क करें',
      bookConsultation: 'परामर्श बुक करें',
      comingSoon: 'जल्द आ रहा है',
      languages: 'भाषाएं',
      specializations: 'विशेषज्ञताएं'
    }
  };

  const getAvailabilityStatus = () => {
    if (lawyer?.isAvailable) {
      return {
        text: labels?.[currentLanguage]?.availableNow,
        color: 'text-success',
        bgColor: 'bg-success/10',
        icon: 'Circle'
      };
    }
    return {
      text: labels?.[currentLanguage]?.offline,
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      icon: 'Circle'
    };
  };

  const getCategoryBadgeColor = (category) => {
    switch (category) {
      case 'legal-aid':
        return 'bg-success/10 text-success border-success/20';
      case 'private':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'ngo':
        return 'bg-accent/10 text-accent border-accent/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={12} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="Star" size={12} className="text-warning fill-current opacity-50" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={12} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  const availabilityStatus = getAvailabilityStatus();

  return (
    <div className={`bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-smooth ${className}`}>
      {/* Header */}
      <div className="flex items-start space-x-4 mb-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
            <Image
              src={lawyer?.avatar}
              alt={lawyer?.avatarAlt}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Availability Indicator */}
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${
            lawyer?.isAvailable ? 'bg-success' : 'bg-muted-foreground'
          }`} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-foreground text-lg mb-1">
                {lawyer?.name?.[currentLanguage]}
              </h3>
              <div className="flex items-center space-x-2 mb-2">
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryBadgeColor(lawyer?.category)}`}>
                  {lawyer?.categoryLabel?.[currentLanguage]}
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${availabilityStatus?.bgColor}`}>
                  <Icon name={availabilityStatus?.icon} size={8} className={availabilityStatus?.color} />
                  <span className={availabilityStatus?.color}>{availabilityStatus?.text}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Rating and Experience */}
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
            <div className="flex items-center space-x-1">
              <div className="flex items-center space-x-0.5">
                {renderStars(lawyer?.rating)}
              </div>
              <span className="ml-1 font-medium">{lawyer?.rating}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={14} />
              <span>{lawyer?.experience} {labels?.[currentLanguage]?.years}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Specializations */}
      <div className="mb-4">
        <p className="text-xs font-medium text-muted-foreground mb-2">
          {labels?.[currentLanguage]?.specializations}
        </p>
        <div className="flex flex-wrap gap-1">
          {lawyer?.specializations?.slice(0, 3)?.map((spec, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
            >
              {spec?.[currentLanguage]}
            </span>
          ))}
          {lawyer?.specializations?.length > 3 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
              +{lawyer?.specializations?.length - 3} more
            </span>
          )}
        </div>
      </div>
      {/* Languages and Location */}
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-muted-foreground text-xs mb-1">{labels?.[currentLanguage]?.languages}</p>
          <p className="text-foreground font-medium">{lawyer?.languages?.[currentLanguage]}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-xs mb-1">Location</p>
          <div className="flex items-center space-x-1">
            <Icon name="MapPin" size={12} className="text-muted-foreground" />
            <p className="text-foreground font-medium">{lawyer?.location?.[currentLanguage]}</p>
          </div>
        </div>
      </div>
      {/* Consultation Fee */}
      <div className="mb-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{labels?.[currentLanguage]?.consultationFee}</span>
          <div className="text-right">
            <span className="text-lg font-semibold text-foreground">₹{lawyer?.consultationFee?.toLocaleString('en-IN')}</span>
            <span className="text-sm text-muted-foreground ml-1">/ session</span>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewProfile(lawyer)}
          className="flex-1"
        >
          <Icon name="Eye" size={14} className="mr-1" />
          {labels?.[currentLanguage]?.viewProfile}
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={() => onContact(lawyer)}
          className="flex-1"
          disabled={!lawyer?.isAvailable}
        >
          <Icon name="MessageCircle" size={14} className="mr-1" />
          {labels?.[currentLanguage]?.contact}
        </Button>
      </div>
      {/* Book Consultation - Coming Soon */}
      <div className="mt-3">
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          disabled
          className="text-muted-foreground"
        >
          <Icon name="Calendar" size={14} className="mr-1" />
          {labels?.[currentLanguage]?.bookConsultation} - {labels?.[currentLanguage]?.comingSoon}
        </Button>
      </div>
    </div>
  );
};

export default LawyerCard;