import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import Image from 'components/AppImage';

const TestimonialsSection = () => {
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

  const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: {
      en: "Mumbai, Maharashtra",
      hi: "मुंबई, महाराष्ट्र"
    },
    caseType: {
      en: "Tenant Dispute",
      hi: "किरायेदार विवाद"
    },
    rating: 5,
    image: "https://images.unsplash.com/photo-1631268088758-3e1fe5346e0c",
    imageAlt: "Professional headshot of Indian woman with long black hair wearing blue blazer smiling at camera",
    testimonial: {
      en: "NyaySetu helped me resolve my landlord dispute in just 3 days. The AI prediction was accurate and the legal notice template saved me ₹15,000 in lawyer fees.",
      hi: "न्यायसेतु ने मुझे केवल 3 दिनों में मेरे मकान मालिक के विवाद को हल करने में मदद की। एआई भविष्यवाणी सटीक थी और कानूनी नोटिस टेम्प्लेट ने मुझे वकील की फीस में ₹15,000 की बचत कराई।"
    }
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: {
      en: "Delhi, NCR",
      hi: "दिल्ली, एनसीआर"
    },
    caseType: {
      en: "Consumer Rights",
      hi: "उपभोक्ता अधिकार"
    },
    rating: 5,
    image: "https://images.unsplash.com/photo-1640724441205-3189a82401ed",
    imageAlt: "Professional headshot of Indian man with short black hair wearing white shirt and dark jacket",
    testimonial: {
      en: "The platform\'s Hindi support made it easy for me to understand my consumer rights. Got my refund within a week using their generated complaint letter.",
      hi: "प्लेटफॉर्म के हिंदी समर्थन ने मेरे लिए अपने उपभोक्ता अधिकारों को समझना आसान बना दिया। उनके जेनरेट किए गए शिकायत पत्र का उपयोग करके एक सप्ताह के भीतर मुझे अपना रिफंड मिल गया।"
    }
  },
  {
    id: 3,
    name: "Anita Patel",
    location: {
      en: "Ahmedabad, Gujarat",
      hi: "अहमदाबाद, गुजरात"
    },
    caseType: {
      en: "Employment Issue",
      hi: "रोजगार मुद्दा"
    },
    rating: 4,
    image: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    imageAlt: "Professional headshot of Indian woman with shoulder-length black hair wearing red blazer smiling confidently",
    testimonial: {
      en: "As a working mother, I couldn't afford expensive legal consultation. NyaySetu's AI guidance helped me understand my maternity leave rights and draft the necessary documents.",
      hi: "एक कामकाजी मां के रूप में, मैं महंगी कानूनी सलाह का खर्च नहीं उठा सकती थी। न्यायसेतु के एआई मार्गदर्शन ने मुझे अपने मातृत्व अवकाश अधिकारों को समझने और आवश्यक दस्तावेज तैयार करने में मदद की।"
    }
  }];


  const successMetrics = [
  {
    id: 1,
    value: "95%",
    label: {
      en: "Case Resolution Rate",
      hi: "केस समाधान दर"
    },
    icon: "CheckCircle"
  },
  {
    id: 2,
    value: "4.8/5",
    label: {
      en: "User Satisfaction",
      hi: "उपयोगकर्ता संतुष्टि"
    },
    icon: "Star"
  },
  {
    id: 3,
    value: "2 Hours",
    label: {
      en: "Average Response Time",
      hi: "औसत प्रतिक्रिया समय"
    },
    icon: "Clock"
  }];


  const content = {
    en: {
      title: "Trusted by Thousands of Indians",
      subtitle: "Real stories from citizens who found justice through our platform",
      viewAll: "View All Success Stories"
    },
    hi: {
      title: "हजारों भारतीयों द्वारा भरोसा किया गया",
      subtitle: "उन नागरिकों की वास्तविक कहानियां जिन्होंने हमारे प्लेटफॉर्म के माध्यम से न्याय पाया",
      viewAll: "सभी सफलता की कहानियां देखें"
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) =>
    <Icon
      key={index}
      name="Star"
      size={16}
      className={index < rating ? "text-warning fill-current" : "text-muted-foreground"} />

    );
  };

  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            {content?.[currentLanguage]?.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {content?.[currentLanguage]?.subtitle}
          </p>
        </div>

        {/* Success Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {successMetrics?.map((metric) =>
          <div key={metric?.id} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name={metric?.icon} size={28} className="text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">{metric?.value}</p>
              <p className="text-sm text-muted-foreground">{metric?.label?.[currentLanguage]}</p>
            </div>
          )}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="bg-card border border-border rounded-xl p-6 shadow-soft hover:shadow-lg transition-all duration-300">

              {/* User Info */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src={testimonial?.image}
                  alt={testimonial?.imageAlt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground truncate">
                    {testimonial?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground truncate">
                    {testimonial?.location?.[currentLanguage]}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-3">
                {renderStars(testimonial?.rating)}
              </div>

              {/* Case Type Badge */}
              <div className="inline-flex items-center space-x-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium mb-4">
                <Icon name="Scale" size={12} />
                <span>{testimonial?.caseType?.[currentLanguage]}</span>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-muted-foreground leading-relaxed">
                "{testimonial?.testimonial?.[currentLanguage]}"
              </blockquote>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-8">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              {currentLanguage === 'en' ? 'Join Thousands of Satisfied Users' : 'हजारों संतुष्ट उपयोगकर्ताओं से जुड़ें'}
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              {currentLanguage === 'en' ? 'Start your legal journey today and experience the power of AI-driven legal assistance designed for India.' : 'आज ही अपनी कानूनी यात्रा शुरू करें और भारत के लिए डिज़ाइन की गई एआई-संचालित कानूनी सहायता की शक्ति का अनुभव करें।'
              }
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => window.location.href = '/legal-intake-chatbot'}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center space-x-2">

                <Icon name="MessageSquare" size={20} />
                <span>{currentLanguage === 'en' ? 'Get Legal Help Now' : 'अभी कानूनी सहायता लें'}</span>
              </button>
              <button className="text-primary hover:text-primary/80 font-medium flex items-center space-x-2">
                <span>{content?.[currentLanguage]?.viewAll}</span>
                <Icon name="ArrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;