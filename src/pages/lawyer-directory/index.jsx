import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Header from '../../components/ui/Header';
import TrustSignalBanner from '../../components/ui/TrustSignalBanner';
import FilterPanel from './components/FilterPanel';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import LawyerCard from './components/LawyerCard';
import LawyerProfileModal from './components/LawyerProfileModal';
import Button from '../../components/ui/Button';

const LawyerDirectory = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    specialization: 'all',
    location: 'all',
    language: 'all',
    consultationMethod: 'all',
    feeRange: 'all',
    experience: 'all',
    availableNow: false
  });
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [filteredLawyers, setFilteredLawyers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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
      title: 'Find Legal Experts',
      subtitle: 'Connect with qualified lawyers across India for your legal needs',
      backToDashboard: 'Back to Dashboard',
      noResults: 'No lawyers found',
      noResultsDesc: 'Try adjusting your filters or search terms to find more lawyers.',
      clearFilters: 'Clear Filters',
      loading: 'Finding lawyers...',
      contactSuccess: 'Contact information will be shared shortly',
      filterResults: 'Filter Results'
    },
    hi: {
      title: 'कानूनी विशेषज्ञ खोजें',
      subtitle: 'अपनी कानूनी आवश्यकताओं के लिए भारत भर के योग्य वकीलों से जुड़ें',
      backToDashboard: 'डैशबोर्ड पर वापस',
      noResults: 'कोई वकील नहीं मिला',
      noResultsDesc: 'अधिक वकील खोजने के लिए अपने फिल्टर या खोज शब्दों को समायोजित करने का प्रयास करें।',
      clearFilters: 'फिल्टर साफ़ करें',
      loading: 'वकील खोज रहे हैं...',
      contactSuccess: 'संपर्क जानकारी जल्द ही साझा की जाएगी',
      filterResults: 'परिणाम फिल्टर करें'
    }
  };

  // Mock lawyers data
  const mockLawyers = [
  {
    id: 1,
    name: { en: 'Advocate Priya Sharma', hi: 'अधिवक्ता प्रिया शर्मा' },
    avatar: "https://images.unsplash.com/photo-1726860766644-125b2a79d771",
    avatarAlt: 'Professional headshot of Indian woman lawyer in black blazer with confident smile',
    category: 'private',
    categoryLabel: { en: 'Private Practice', hi: 'निजी प्रैक्टिस' },
    specializations: [
    { en: 'Contract Law', hi: 'अनुबंध कानून' },
    { en: 'Employment Law', hi: 'रोजगार कानून' },
    { en: 'Consumer Protection', hi: 'उपभोक्ता संरक्षण' }],

    experience: 8,
    rating: 4.8,
    reviewCount: 124,
    consultationFee: 2500,
    location: { en: 'Delhi', hi: 'दिल्ली' },
    languages: { en: 'English, Hindi', hi: 'अंग्रेजी, हिंदी' },
    isAvailable: true,
    successRate: '92%',
    casesHandled: '200+',
    responseTime: '1h',
    about: {
      en: `Experienced lawyer specializing in contract disputes and employment law. I have successfully handled over 200 cases with a 92% success rate. My approach focuses on providing clear legal guidance and achieving favorable outcomes for my clients.`,
      hi: `अनुबंध विवाद और रोजगार कानून में विशेषज्ञता रखने वाले अनुभवी वकील। मैंने 92% सफलता दर के साथ 200 से अधिक मामलों को सफलतापूर्वक संभाला है। मेरा दृष्टिकोण स्पष्ट कानूनी मार्गदर्शन प्रदान करने और अपने ग्राहकों के लिए अनुकूल परिणाम प्राप्त करने पर केंद्रित है।`
    },
    education: [
    {
      degree: { en: 'LLB from Delhi University', hi: 'दिल्ली विश्वविद्यालय से एलएलबी' },
      institution: { en: 'Delhi University', hi: 'दिल्ली विश्वविद्यालय' },
      year: '2015'
    }],

    barRegistration: 'Delhi Bar Council - Reg. No. DL/2015/12345'
  },
  {
    id: 2,
    name: { en: 'Advocate Rajesh Kumar', hi: 'अधिवक्ता राजेश कुमार' },
    avatar: "https://images.unsplash.com/photo-1632255659350-44e0efe04b3f",
    avatarAlt: 'Professional headshot of middle-aged Indian man lawyer in navy suit with glasses',
    category: 'legal-aid',
    categoryLabel: { en: 'Legal Aid', hi: 'कानूनी सहायता' },
    specializations: [
    { en: 'Tenant Law', hi: 'किरायेदार कानून' },
    { en: 'Consumer Protection', hi: 'उपभोक्ता संरक्षण' },
    { en: 'Family Law', hi: 'पारिवारिक कानून' }],

    experience: 12,
    rating: 4.6,
    reviewCount: 89,
    consultationFee: 500,
    location: { en: 'Mumbai', hi: 'मुंबई' },
    languages: { en: 'Hindi, Marathi, English', hi: 'हिंदी, मराठी, अंग्रेजी' },
    isAvailable: false,
    successRate: '88%',
    casesHandled: '300+',
    responseTime: '3h',
    about: {
      en: `Dedicated legal aid lawyer with 12 years of experience helping underprivileged clients. Specializes in tenant rights and consumer protection cases. Committed to providing accessible legal services to those who need it most.`,
      hi: `वंचित ग्राहकों की मदद करने में 12 साल के अनुभव के साथ समर्पित कानूनी सहायता वकील। किरायेदार अधिकार और उपभोक्ता संरक्षण मामलों में विशेषज्ञता। उन लोगों को सुलभ कानूनी सेवाएं प्रदान करने के लिए प्रतिबद्ध जिन्हें इसकी सबसे अधिक आवश्यकता है।`
    },
    education: [
    {
      degree: { en: 'LLM from Mumbai University', hi: 'मुंबई विश्वविद्यालय से एलएलएम' },
      institution: { en: 'Mumbai University', hi: 'मुंबई विश्वविद्यालय' },
      year: '2011'
    }],

    barRegistration: 'Maharashtra Bar Council - Reg. No. MH/2011/67890'
  },
  {
    id: 3,
    name: { en: 'Advocate Meera Patel', hi: 'अधिवक्ता मीरा पटेल' },
    avatar: "https://images.unsplash.com/photo-1652396944757-ad27b62b33f6",
    avatarAlt: 'Professional headshot of young Indian woman lawyer in white shirt with warm smile',
    category: 'ngo',
    categoryLabel: { en: 'NGO Lawyer', hi: 'एनजीओ वकील' },
    specializations: [
    { en: 'Copyright Law', hi: 'कॉपीराइट कानून' },
    { en: 'Employment Law', hi: 'रोजगार कानून' },
    { en: 'Women Rights', hi: 'महिला अधिकार' }],

    experience: 6,
    rating: 4.9,
    reviewCount: 67,
    consultationFee: 1000,
    location: { en: 'Bangalore', hi: 'बैंगलोर' },
    languages: { en: 'English, Hindi, Kannada', hi: 'अंग्रेजी, हिंदी, कन्नड़' },
    isAvailable: true,
    successRate: '95%',
    casesHandled: '150+',
    responseTime: '30min',
    about: {
      en: `Passionate advocate for women's rights and intellectual property protection. Works with various NGOs to provide legal support to marginalized communities. Specializes in copyright infringement and employment discrimination cases.`,
      hi: `महिलाओं के अधिकारों और बौद्धिक संपदा संरक्षण के लिए भावुक वकील। हाशिए के समुदायों को कानूनी सहायता प्रदान करने के लिए विभिन्न एनजीओ के साथ काम करती है। कॉपीराइट उल्लंघन और रोजगार भेदभाव के मामलों में विशेषज्ञता।`
    },
    education: [
    {
      degree: { en: 'LLB from National Law School', hi: 'नेशनल लॉ स्कूल से एलएलबी' },
      institution: { en: 'National Law School of India', hi: 'नेशनल लॉ स्कूल ऑफ इंडिया' },
      year: '2017'
    }],

    barRegistration: 'Karnataka Bar Council - Reg. No. KA/2017/34567'
  },
  {
    id: 4,
    name: { en: 'Advocate Arjun Singh', hi: 'अधिवक्ता अर्जुन सिंह' },
    avatar: "https://images.unsplash.com/photo-1567601266833-502b29406f53", avatarAlt: 'Professional headshot of young Indian man lawyer in dark suit with confident expression', category: 'private',
    categoryLabel: { en: 'Private Practice', hi: 'निजी प्रैक्टिस' },
    specializations: [
    { en: 'Criminal Law', hi: 'आपराधिक कानून' },
    { en: 'Contract Law', hi: 'अनुबंध कानून' },
    { en: 'Corporate Law', hi: 'कॉर्पोरेट कानून' }],

    experience: 15,
    rating: 4.7,
    reviewCount: 203,
    consultationFee: 5000,
    location: { en: 'Chennai', hi: 'चेन्नई' },
    languages: { en: 'English, Hindi, Tamil', hi: 'अंग्रेजी, हिंदी, तमिल' },
    isAvailable: true,
    successRate: '90%', casesHandled: '400+', responseTime: '2h',
    about: {
      en: `Senior advocate with extensive experience in criminal and corporate law. Known for meticulous case preparation and strong courtroom presence. Has successfully defended numerous high-profile cases over 15 years of practice.`,
      hi: `आपराधिक और कॉर्पोरेट कानून में व्यापक अनुभव के साथ वरिष्ठ अधिवक्ता। सूक्ष्म मामले की तैयारी और मजबूत कोर्टरूम उपस्थिति के लिए जाने जाते हैं। 15 साल के अभ्यास में कई हाई-प्रोफाइल मामलों का सफलतापूर्वक बचाव किया है।`
    },
    education: [
    {
      degree: { en: 'LLM from Madras University', hi: 'मद्रास विश्वविद्यालय से एलएलएम' },
      institution: { en: 'University of Madras', hi: 'मद्रास विश्वविद्यालय' },
      year: '2008'
    }],

    barRegistration: 'Tamil Nadu Bar Council - Reg. No. TN/2008/98765'
  },
  {
    id: 5,
    name: { en: 'Advocate Sunita Reddy', hi: 'अधिवक्ता सुनीता रेड्डी' },
    avatar: "https://images.unsplash.com/photo-1704642407844-858608e2697f", avatarAlt: 'Professional headshot of middle-aged Indian woman lawyer in maroon blazer with kind expression', category: 'legal-aid',
    categoryLabel: { en: 'Legal Aid', hi: 'कानूनी सहायता' },
    specializations: [
    { en: 'Family Law', hi: 'पारिवारिक कानून' },
    { en: 'Domestic Violence', hi: 'घरेलू हिंसा' },
    { en: 'Child Custody', hi: 'बाल हिरासत' }],

    experience: 10,
    rating: 4.8,
    reviewCount: 156,
    consultationFee: 750,
    location: { en: 'Hyderabad', hi: 'हैदराबाद' },
    languages: { en: 'Telugu, Hindi, English', hi: 'तेलुगु, हिंदी, अंग्रेजी' },
    isAvailable: false,
    successRate: '87%', casesHandled: '250+', responseTime: '4h',
    about: {
      en: `Compassionate family law specialist with a decade of experience in domestic violence and child custody cases. Dedicated to protecting vulnerable family members and ensuring fair legal outcomes in sensitive family matters.`,
      hi: `घरेलू हिंसा और बाल हिरासत के मामलों में एक दशक के अनुभव के साथ दयालु पारिवारिक कानून विशेषज्ञ। कमजोर पारिवारिक सदस्यों की सुरक्षा और संवेदनशील पारिवारिक मामलों में निष्पक्ष कानूनी परिणाम सुनिश्चित करने के लिए समर्पित।`
    },
    education: [
    {
      degree: { en: 'LLB from Osmania University', hi: 'उस्मानिया विश्वविद्यालय से एलएलबी' },
      institution: { en: 'Osmania University', hi: 'उस्मानिया विश्वविद्यालय' },
      year: '2013'
    }],

    barRegistration: 'Telangana Bar Council - Reg. No. TS/2013/45678'
  },
  {
    id: 6,
    name: { en: 'Advocate Vikram Joshi', hi: 'अधिवक्ता विक्रम जोशी' },
    avatar: "https://images.unsplash.com/photo-1679966749348-51a43e0ac460", avatarAlt: 'Professional headshot of Indian man lawyer in gray suit with serious expression and beard', category: 'private',
    categoryLabel: { en: 'Private Practice', hi: 'निजी प्रैक्टिस' },
    specializations: [
    { en: 'Real Estate Law', hi: 'रियल एस्टेट कानून' },
    { en: 'Property Disputes', hi: 'संपत्ति विवाद' },
    { en: 'Contract Law', hi: 'अनुबंध कानून' }],

    experience: 9,
    rating: 4.5,
    reviewCount: 98,
    consultationFee: 3000,
    location: { en: 'Pune', hi: 'पुणे' },
    languages: { en: 'Marathi, Hindi, English', hi: 'मराठी, हिंदी, अंग्रेजी' },
    isAvailable: true,
    successRate: '89%', casesHandled: '180+', responseTime: '1.5h',
    about: {
      en: `Real estate law expert with 9 years of experience in property disputes and contract negotiations. Helps clients navigate complex property transactions and resolve ownership disputes effectively.`,
      hi: `संपत्ति विवाद और अनुबंध बातचीत में 9 साल के अनुभव के साथ रियल एस्टेट कानून विशेषज्ञ। ग्राहकों को जटिल संपत्ति लेनदेन में नेविगेट करने और स्वामित्व विवादों को प्रभावी रूप से हल करने में मदद करता है।`
    },
    education: [
    {
      degree: { en: 'LLB from Pune University', hi: 'पुणे विश्वविद्यालय से एलएलबी' },
      institution: { en: 'University of Pune', hi: 'पुणे विश्वविद्यालय' },
      year: '2014'
    }],

    barRegistration: 'Maharashtra Bar Council - Reg. No. MH/2014/23456'
  }];


  useEffect(() => {
    filterAndSortLawyers();
  }, [filters, sortBy, searchQuery]);

  const filterAndSortLawyers = () => {
    setIsLoading(true);

    setTimeout(() => {
      let filtered = [...mockLawyers];

      // Apply search filter
      if (searchQuery?.trim()) {
        filtered = filtered?.filter((lawyer) =>
        lawyer?.name?.[currentLanguage]?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        lawyer?.specializations?.some((spec) =>
        spec?.[currentLanguage]?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        ) ||
        lawyer?.location?.[currentLanguage]?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
      }

      // Apply category filter
      if (filters?.category !== 'all') {
        filtered = filtered?.filter((lawyer) => lawyer?.category === filters?.category);
      }

      // Apply specialization filter
      if (filters?.specialization !== 'all') {
        filtered = filtered?.filter((lawyer) =>
        lawyer?.specializations?.some((spec) =>
        spec?.en?.toLowerCase()?.includes(filters?.specialization) ||
        spec?.hi?.toLowerCase()?.includes(filters?.specialization)
        )
        );
      }

      // Apply location filter
      if (filters?.location !== 'all') {
        filtered = filtered?.filter((lawyer) =>
        lawyer?.location?.en?.toLowerCase() === filters?.location ||
        lawyer?.location?.hi?.toLowerCase() === filters?.location
        );
      }

      // Apply availability filter
      if (filters?.availableNow) {
        filtered = filtered?.filter((lawyer) => lawyer?.isAvailable);
      }

      // Apply fee range filter
      if (filters?.feeRange !== 'all') {
        const [min, max] = filters?.feeRange?.split('-')?.map((v) => v?.replace('+', ''));
        filtered = filtered?.filter((lawyer) => {
          if (max) {
            return lawyer?.consultationFee >= parseInt(min) && lawyer?.consultationFee <= parseInt(max);
          } else {
            return lawyer?.consultationFee >= parseInt(min);
          }
        });
      }

      // Apply experience filter
      if (filters?.experience !== 'all') {
        filtered = filtered?.filter((lawyer) => {
          switch (filters?.experience) {
            case 'junior':
              return lawyer?.experience >= 1 && lawyer?.experience <= 5;
            case 'mid':
              return lawyer?.experience > 5 && lawyer?.experience <= 10;
            case 'senior':
              return lawyer?.experience > 10;
            default:
              return true;
          }
        });
      }

      // Apply sorting
      filtered?.sort((a, b) => {
        switch (sortBy) {
          case 'rating':
            return b?.rating - a?.rating;
          case 'experience':
            return b?.experience - a?.experience;
          case 'fee-low':
            return a?.consultationFee - b?.consultationFee;
          case 'fee-high':
            return b?.consultationFee - a?.consultationFee;
          case 'availability':
            return b?.isAvailable - a?.isAvailable;
          case 'name':
            return a?.name?.[currentLanguage]?.localeCompare(b?.name?.[currentLanguage]);
          default:
            return 0;
        }
      });

      setFilteredLawyers(filtered);
      setIsLoading(false);
    }, 500);
  };

  const handleSearch = () => {
    filterAndSortLawyers();
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      specialization: 'all',
      location: 'all',
      language: 'all',
      consultationMethod: 'all',
      feeRange: 'all',
      experience: 'all',
      availableNow: false
    });
    setSearchQuery('');
  };

  const handleViewProfile = (lawyer) => {
    setSelectedLawyer(lawyer);
    setIsProfileModalOpen(true);
  };

  const handleContact = (lawyer) => {
    // Mock contact functionality
    alert(labels?.[currentLanguage]?.contactSuccess);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/user-dashboard')}
              className="text-muted-foreground hover:text-foreground">

              <Icon name="ArrowLeft" size={16} className="mr-2" />
              {labels?.[currentLanguage]?.backToDashboard}
            </Button>
          </div>
          
          <div className="text-center lg:text-left">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              {labels?.[currentLanguage]?.title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl lg:mx-0 mx-auto">
              {labels?.[currentLanguage]?.subtitle}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearch={handleSearch} />

        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter Panel */}
          <div className="lg:w-80 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFiltersChange={setFilters}
              onClearFilters={handleClearFilters} />

          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort Controls */}
            <div className="mb-6">
              <SortControls
                sortBy={sortBy}
                onSortChange={setSortBy}
                resultCount={filteredLawyers?.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode} />

            </div>

            {/* Loading State */}
            {isLoading &&
            <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-muted-foreground">{labels?.[currentLanguage]?.loading}</p>
                </div>
              </div>
            }

            {/* Lawyers Grid */}
            {!isLoading && filteredLawyers?.length > 0 &&
            <div className={`grid gap-6 ${
            viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`
            }>
                {filteredLawyers?.map((lawyer) =>
              <LawyerCard
                key={lawyer?.id}
                lawyer={lawyer}
                onViewProfile={handleViewProfile}
                onContact={handleContact} />

              )}
              </div>
            }

            {/* No Results */}
            {!isLoading && filteredLawyers?.length === 0 &&
            <div className="text-center py-12">
                <Icon name="Users" size={48} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {labels?.[currentLanguage]?.noResults}
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  {labels?.[currentLanguage]?.noResultsDesc}
                </p>
                <Button
                variant="outline"
                onClick={handleClearFilters}>

                  {labels?.[currentLanguage]?.clearFilters}
                </Button>
              </div>
            }
          </div>
        </div>
      </main>
      {/* Lawyer Profile Modal */}
      <LawyerProfileModal
        lawyer={selectedLawyer}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onContact={handleContact} />

      {/* Trust Signal Banner */}
      <TrustSignalBanner variant="footer" />
    </div>);

};

export default LawyerDirectory;