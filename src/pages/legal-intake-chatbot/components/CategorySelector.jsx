import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const CategorySelector = ({ onSelect, selectedCategory, currentLanguage }) => {
  const categories = [
    {
      id: 'tenant',
      label: { en: 'Tenant Disputes', hi: 'किरायेदार विवाद' },
      description: { en: 'Rent, eviction, property issues', hi: 'किराया, बेदखली, संपत्ति के मुद्दे' },
      icon: 'Home',
      color: 'text-blue-600'
    },
    {
      id: 'contract',
      label: { en: 'Contract Issues', hi: 'अनुबंध के मुद्दे' },
      description: { en: 'Breach, disputes, agreements', hi: 'उल्लंघन, विवाद, समझौते' },
      icon: 'FileText',
      color: 'text-green-600'
    },
    {
      id: 'consumer',
      label: { en: 'Consumer Complaints', hi: 'उपभोक्ता शिकायतें' },
      description: { en: 'Product defects, service issues', hi: 'उत्पाद दोष, सेवा समस्याएं' },
      icon: 'ShoppingCart',
      color: 'text-orange-600'
    },
    {
      id: 'neighbour',
      label: { en: 'Neighbour Disputes', hi: 'पड़ोसी विवाد' },
      description: { en: 'Noise, boundary, nuisance', hi: 'शोर, सीमा, उपद्रव' },
      icon: 'Users',
      color: 'text-purple-600'
    },
    {
      id: 'copyright',
      label: { en: 'Copyright Issues', hi: 'कॉपीराइट के मुद्दे' },
      description: { en: 'Infringement, piracy, IP theft', hi: 'उल्लंघन, पायरेसी, आईपी चोरी' },
      icon: 'Shield',
      color: 'text-red-600'
    },
    {
      id: 'employment',
      label: { en: 'Employment Issues', hi: 'रोजगार के मुद्दे' },
      description: { en: 'Salary, harassment, termination', hi: 'वेतन, उत्पीड़न, समाप्ति' },
      icon: 'Briefcase',
      color: 'text-indigo-600'
    }
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-foreground mb-4">
        {currentLanguage === 'en' ?'Please select the category that best describes your legal issue:' :'कृपया उस श्रेणी का चयन करें जो आपकी कानूनी समस्या का सबसे अच्छा वर्णन करती है:'
        }
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onSelect(category)}
            className={`p-4 rounded-lg border-2 text-left transition-smooth hover:shadow-soft ${
              selectedCategory?.id === category?.id
                ? 'border-primary bg-primary/10' :'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${category?.color}`}>
                <Icon name={category?.icon} size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground text-sm">
                  {category?.label?.[currentLanguage]}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {category?.description?.[currentLanguage]}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;