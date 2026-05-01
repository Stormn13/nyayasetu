import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import TrustSignalBanner from '../../components/ui/TrustSignalBanner';
import PredictionOverview from './components/PredictionOverview';
import ExplainabilityPanel from './components/ExplainabilityPanel';
import CostTimeEstimation from './components/CostTimeEstimation';
import RecommendationsPanel from './components/RecommendationsPanel';
import ActionButtons from './components/ActionButtons';
import WarningIndicators from './components/WarningIndicators';
import Icon from '../../components/AppIcon';

const CasePredictionResults = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
      clearTimeout(timer);
    };
  }, []);

  // Mock data for case prediction results
  const mockPredictionData = {
    id: "case_pred_001",
    outcome: {
      en: "Favorable Outcome Expected",
      hi: "अनुकूल परिणाम अपेक्षित"
    },
    confidence: 78,
    caseType: {
      en: "Tenant Rights Dispute",
      hi: "किरायेदार अधिकार विवाद"
    },
    jurisdiction: {
      en: "Delhi District Court",
      hi: "दिल्ली जिला न्यायालय"
    },
    estimatedTime: {
      en: "6-12 months",
      hi: "6-12 महीने"
    },
    estimatedCost: {
      en: "₹25,000 - ₹75,000",
      hi: "₹25,000 - ₹75,000"
    }
  };

  const mockReasoningFactors = [
    {
      id: "factor_1",
      type: "precedent",
      title: {
        en: "Strong Legal Precedent",
        hi: "मजबूत कानूनी मिसाल"
      },
      description: {
        en: "Similar cases in Delhi courts have shown favorable outcomes for tenants with proper documentation",
        hi: "दिल्ली न्यायालयों में उचित दस्तावेजीकरण वाले किरायेदारों के लिए समान मामलों में अनुकूल परिणाम दिखे हैं"
      },
      weight: 85,
      impact: "positive",
      impactLabel: {
        en: "Positive Impact",
        hi: "सकारात्मक प्रभाव"
      },
      legalPrinciple: {
        en: "The Rent Control Act provides strong protection for tenants against unlawful eviction when proper rent receipts and agreements are maintained.",
        hi: "किराया नियंत्रण अधिनियम उचित किराया रसीद और समझौते बनाए रखने पर अवैध बेदखली के खिलाफ किरायेदारों को मजबूत सुरक्षा प्रदान करता है।"
      },
      precedentCases: [
        { name: "Sharma vs. Gupta", year: "2022" },
        { name: "Delhi Rent Tribunal Case #456", year: "2023" }
      ]
    },
    {
      id: "factor_2",
      type: "evidence",
      title: {
        en: "Sufficient Documentation",
        hi: "पर्याप्त दस्तावेजीकरण"
      },
      description: {
        en: "Your rent receipts and lease agreement provide strong evidence for your case",
        hi: "आपकी किराया रसीदें और पट्टा समझौता आपके मामले के लिए मजबूत सबूत प्रदान करते हैं"
      },
      weight: 72,
      impact: "positive",
      impactLabel: {
        en: "Positive Impact",
        hi: "सकारात्मक प्रभाव"
      },
      legalPrinciple: {
        en: "Proper documentation is crucial in tenant disputes. Rent receipts serve as primary evidence of tenancy relationship.",
        hi: "किरायेदार विवादों में उचित दस्तावेजीकरण महत्वपूर्ण है। किराया रसीदें किरायेदारी संबंध के प्राथमिक सबूत के रूप में काम करती हैं।"
      },
      precedentCases: [
        { name: "Documentation Standards Case", year: "2023" }
      ]
    },
    {
      id: "factor_3",
      type: "timeline",
      title: {
        en: "Notice Period Compliance",
        hi: "नोटिस अवधि अनुपालन"
      },
      description: {
        en: "The landlord\'s notice period may not comply with legal requirements",
        hi: "मकान मालिक की नोटिस अवधि कानूनी आवश्यकताओं का अनुपालन नहीं कर सकती"
      },
      weight: 65,
      impact: "neutral",
      impactLabel: {
        en: "Neutral Impact",
        hi: "तटस्थ प्रभाव"
      },
      legalPrinciple: {
        en: "Legal notice periods must be strictly followed as per the Rent Control Act provisions.",
        hi: "किराया नियंत्रण अधिनियम प्रावधानों के अनुसार कानूनी नोटिस अवधि का सख्ती से पालन किया जाना चाहिए।"
      },
      precedentCases: [
        { name: "Notice Period Violation Case", year: "2022" }
      ]
    }
  ];

  const mockEstimationData = {
    resolutionPaths: [
      {
        id: "mediation",
        type: "mediation",
        name: {
          en: "Mediation",
          hi: "मध्यस्थता"
        },
        shortDescription: {
          en: "Resolve through mediation",
          hi: "मध्यस्थता के माध्यम से समाधान"
        },
        description: {
          en: "Attempt to resolve the dispute through a neutral mediator before going to court. This is often the fastest and most cost-effective option.",
          hi: "न्यायालय जाने से पहले एक तटस्थ मध्यस्थ के माध्यम से विवाद को सुलझाने का प्रयास करें। यह अक्सर सबसे तेज़ और सबसे लागत-प्रभावी विकल्प है।"
        },
        cost: { min: 5000, max: 15000 },
        timeline: {
          en: "2-4 weeks",
          hi: "2-4 सप्ताह"
        },
        timelineNote: {
          en: "If both parties agree",
          hi: "यदि दोनों पक्ष सहमत हों"
        },
        successRate: 65,
        riskLevel: "low",
        riskLabel: {
          en: "Low Risk",
          hi: "कम जोखिम"
        },
        recommended: true,
        recommendationReason: {
          en: "Given your strong documentation and the nature of the dispute, mediation offers the best balance of speed, cost, and success probability.",
          hi: "आपके मजबूत दस्तावेजीकरण और विवाद की प्रकृति को देखते हुए, मध्यस्थता गति, लागत और सफलता की संभावना का सबसे अच्छा संतुलन प्रदान करती है।"
        },
        includes: [
          {
            en: "Mediator fees",
            hi: "मध्यस्थ शुल्क"
          },
          {
            en: "Documentation review",
            hi: "दस्तावेज़ समीक्षा"
          },
          {
            en: "Settlement agreement drafting",
            hi: "समझौता समझौता मसौदा तैयार करना"
          }
        ],
        additionalCosts: [
          {
            en: "Legal consultation (₹2,000-5,000)",
            hi: "कानूनी परामर्श (₹2,000-5,000)"
          },
          {
            en: "Document notarization (₹500-1,000)",
            hi: "दस्तावेज़ नोटरीकरण (₹500-1,000)"
          }
        ],
        cost: {
          min: 5000,
          max: 15000,
          note: {
            en: "Including mediator and administrative fees",
            hi: "मध्यस्थ और प्रशासनिक शुल्क सहित"
          }
        }
      },
      {
        id: "legal_notice",
        type: "legal_notice",
        name: {
          en: "Legal Notice",
          hi: "कानूनी नोटिस"
        },
        shortDescription: {
          en: "Send formal legal notice",
          hi: "औपचारिक कानूनी नोटिस भेजें"
        },
        description: {
          en: "Send a formal legal notice to the landlord demanding compliance with tenant rights. This often resolves disputes without court intervention.",
          hi: "किरायेदार अधिकारों के अनुपालन की मांग करते हुए मकान मालिक को एक औपचारिक कानूनी नोटिस भेजें। यह अक्सर न्यायालय के हस्तक्षेप के बिना विवादों को हल करता है।"
        },
        cost: { min: 8000, max: 25000 },
        timeline: {
          en: "3-6 weeks",
          hi: "3-6 सप्ताह"
        },
        timelineNote: {
          en: "Including response time",
          hi: "प्रतिक्रिया समय सहित"
        },
        successRate: 58,
        riskLevel: "low",
        riskLabel: {
          en: "Low Risk",
          hi: "कम जोखिम"
        },
        recommended: false,
        includes: [
          {
            en: "Legal notice drafting",
            hi: "कानूनी नोटिस मसौदा तैयार करना"
          },
          {
            en: "Registered post delivery",
            hi: "पंजीकृत डाक वितरण"
          },
          {
            en: "Follow-up correspondence",
            hi: "अनुवर्ती पत्राचार"
          }
        ],
        additionalCosts: [
          {
            en: "Lawyer consultation (₹3,000-8,000)",
            hi: "वकील परामर्श (₹3,000-8,000)"
          },
          {
            en: "Court filing if escalated (₹15,000+)",
            hi: "यदि बढ़ाया जाए तो न्यायालय फाइलिंग (₹15,000+)"
          }
        ]
      },
      {
        id: "court_filing",
        type: "court_filing",
        name: {
          en: "Court Filing",
          hi: "न्यायालय फाइलिंग"
        },
        shortDescription: {
          en: "File case in court",
          hi: "न्यायालय में मामला दर्ज करें"
        },
        description: {
          en: "File a formal case in the appropriate court. This provides the strongest legal protection but takes longer and costs more.",
          hi: "उपयुक्त न्यायालय में एक औपचारिक मामला दर्ज करें। यह सबसे मजबूत कानूनी सुरक्षा प्रदान करता है लेकिन अधिक समय लेता है और अधिक खर्च होता है।"
        },
        cost: { min: 25000, max: 75000 },
        timeline: {
          en: "6-12 months",
          hi: "6-12 महीने"
        },
        timelineNote: {
          en: "Depending on court schedule",
          hi: "न्यायालय की अनुसूची के आधार पर"
        },
        successRate: 78,
        riskLevel: "medium",
        riskLabel: {
          en: "Medium Risk",
          hi: "मध्यम जोखिम"
        },
        recommended: false,
        includes: [
          {
            en: "Court filing fees",
            hi: "न्यायालय फाइलिंग शुल्क"
          },
          {
            en: "Legal representation",
            hi: "कानूनी प्रतिनिधित्व"
          },
          {
            en: "Document preparation",
            hi: "दस्तावेज़ तैयारी"
          }
        ],
        additionalCosts: [
          {
            en: "Additional hearings (₹5,000 each)",
            hi: "अतिरिक्त सुनवाई (₹5,000 प्रत्येक)"
          },
          {
            en: "Expert witness fees (₹10,000+)",
            hi: "विशेषज्ञ गवाह शुल्क (₹10,000+)"
          }
        ]
      },
      {
        id: "arbitration",
        type: "arbitration",
        name: {
          en: "Arbitration",
          hi: "मध्यस्थता न्यायाधिकरण"
        },
        shortDescription: {
          en: "Private arbitration",
          hi: "निजी मध्यस्थता"
        },
        description: {
          en: "Resolve through private arbitration if your lease agreement includes an arbitration clause. Faster than court but requires mutual consent.",
          hi: "यदि आपके पट्टा समझौते में मध्यस्थता खंड शामिल है तो निजी मध्यस्थता के माध्यम से समाधान करें। न्यायालय से तेज़ लेकिन पारस्परिक सहमति की आवश्यकता है।"
        },
        cost: { min: 15000, max: 40000 },
        timeline: {
          en: "2-4 months",
          hi: "2-4 महीने"
        },
        timelineNote: {
          en: "If arbitration clause exists",
          hi: "यदि मध्यस्थता खंड मौजूद है"
        },
        successRate: 72,
        riskLevel: "medium",
        riskLabel: {
          en: "Medium Risk",
          hi: "मध्यम जोखिम"
        },
        recommended: false,
        includes: [
          {
            en: "Arbitrator fees",
            hi: "मध्यस्थ शुल्क"
          },
          {
            en: "Venue costs",
            hi: "स्थान लागत"
          },
          {
            en: "Award enforcement",
            hi: "पुरस्कार प्रवर्तन"
          }
        ],
        additionalCosts: [
          {
            en: "Legal counsel (₹10,000-20,000)",
            hi: "कानूनी सलाहकार (₹10,000-20,000)"
          },
          {
            en: "Document translation (₹2,000-5,000)",
            hi: "दस्तावेज़ अनुवाद (₹2,000-5,000)"
          }
        ]
      }
    ]
  };

  const mockRecommendations = {
    immediateActions: [
      {
        title: {
          en: "Gather All Documentation",
          hi: "सभी दस्तावेज़ एकत्र करें"
        },
        description: {
          en: "Collect all rent receipts, lease agreement, and communication records with your landlord",
          hi: "सभी किराया रसीदें, पट्टा समझौता, और अपने मकान मालिक के साथ संचार रिकॉर्ड एकत्र करें"
        },
        priority: "high",
        deadline: {
          en: "Within 3 days",
          hi: "3 दिनों के भीतर"
        }
      },
      {
        title: {
          en: "Respond to Eviction Notice",
          hi: "बेदखली नोटिस का जवाब दें"
        },
        description: {
          en: "Prepare and send a formal response to the landlord\'s eviction notice citing your rights",
          hi: "अपने अधिकारों का हवाला देते हुए मकान मालिक के बेदखली नोटिस का औपचारिक जवाब तैयार करें और भेजें"
        },
        priority: "high",
        deadline: {
          en: "Within 7 days",
          hi: "7 दिनों के भीतर"
        }
      },
      {
        title: {
          en: "Consult Legal Aid",
          hi: "कानूनी सहायता से सलाह लें"
        },
        description: {
          en: "Contact local legal aid services for free or low-cost legal consultation",
          hi: "मुफ्त या कम लागत वाली कानूनी सलाह के लिए स्थानीय कानूनी सहायता सेवाओं से संपर्क करें"
        },
        priority: "medium",
        deadline: {
          en: "Within 5 days",
          hi: "5 दिनों के भीतर"
        }
      }
    ],
    requiredDocuments: [
      {
        name: {
          en: "Rent Receipts",
          hi: "किराया रसीदें"
        },
        description: {
          en: "All rent payment receipts for the past 12 months",
          hi: "पिछले 12 महीनों की सभी किराया भुगतान रसीदें"
        },
        required: true,
        template: true
      },
      {
        name: {
          en: "Lease Agreement",
          hi: "पट्टा समझौता"
        },
        description: {
          en: "Original signed lease agreement or rental agreement",
          hi: "मूल हस्ताक्षरित पट्टा समझौता या किराया समझौता"
        },
        required: true,
        template: false
      },
      {
        name: {
          en: "Communication Records",
          hi: "संचार रिकॉर्ड"
        },
        description: {
          en: "WhatsApp messages, emails, or letters exchanged with landlord",
          hi: "मकान मालिक के साथ आदान-प्रदान किए गए व्हाट्सएप संदेश, ईमेल, या पत्र"
        },
        required: false,
        template: false
      },
      {
        name: {
          en: "Property Photos",
          hi: "संपत्ति की तस्वीरें"
        },
        description: {
          en: "Current condition of the rented property with timestamps",
          hi: "टाइमस्टैम्प के साथ किराए की संपत्ति की वर्तमान स्थिति"
        },
        required: false,
        template: false
      }
    ],
    alternatives: [
      {
        title: {
          en: "Negotiate Directly",
          hi: "सीधे बातचीत करें"
        },
        description: {
          en: "Attempt direct negotiation with landlord to reach a mutually acceptable solution",
          hi: "पारस्परिक रूप से स्वीकार्य समाधान तक पहुंचने के लिए मकान मालिक के साथ सीधी बातचीत का प्रयास करें"
        },
        cost: {
          en: "Free",
          hi: "मुफ्त"
        },
        time: {
          en: "1-2 weeks",
          hi: "1-2 सप्ताह"
        }
      },
      {
        title: {
          en: "Tenant Rights Organization",
          hi: "किरायेदार अधिकार संगठन"
        },
        description: {
          en: "Seek help from local tenant rights organizations for advocacy and support",
          hi: "वकालत और समर्थन के लिए स्थानीय किरायेदार अधिकार संगठनों से सहायता लें"
        },
        cost: {
          en: "₹1,000-3,000",
          hi: "₹1,000-3,000"
        },
        time: {
          en: "2-4 weeks",
          hi: "2-4 सप्ताह"
        }
      }
    ],
    timeline: [
      {
        title: {
          en: "Document Collection",
          hi: "दस्तावेज़ संग्रह"
        },
        description: {
          en: "Gather all necessary documents and evidence",
          hi: "सभी आवश्यक दस्तावेज़ और सबूत एकत्र करें"
        },
        timeframe: {
          en: "Days 1-3",
          hi: "दिन 1-3"
        }
      },
      {
        title: {
          en: "Legal Consultation",
          hi: "कानूनी परामर्श"
        },
        description: {
          en: "Consult with a lawyer or legal aid service",
          hi: "एक वकील या कानूनी सहायता सेवा से सलाह लें"
        },
        timeframe: {
          en: "Days 4-7",
          hi: "दिन 4-7"
        }
      },
      {
        title: {
          en: "Response Preparation",
          hi: "प्रतिक्रिया तैयारी"
        },
        description: {
          en: "Prepare formal response to eviction notice",
          hi: "बेदखली नोटिस का औपचारिक जवाब तैयार करें"
        },
        timeframe: {
          en: "Days 8-10",
          hi: "दिन 8-10"
        }
      },
      {
        title: {
          en: "Mediation Attempt",
          hi: "मध्यस्थता प्रयास"
        },
        description: {
          en: "Attempt mediation or direct negotiation",
          hi: "मध्यस्थता या सीधी बातचीत का प्रयास करें"
        },
        timeframe: {
          en: "Weeks 2-4",
          hi: "सप्ताह 2-4"
        }
      },
      {
        title: {
          en: "Legal Action",
          hi: "कानूनी कार्रवाई"
        },
        description: {
          en: "File legal notice or court case if needed",
          hi: "यदि आवश्यक हो तो कानूनी नोटिस या न्यायालय मामला दर्ज करें"
        },
        timeframe: {
          en: "Week 5+",
          hi: "सप्ताह 5+"
        }
      }
    ]
  };

  const mockWarnings = [
    {
      id: "warning_1",
      type: "frivolous",
      title: {
        en: "Potential Frivolous Case Risk",
        hi: "संभावित तुच्छ मामला जोखिम"
      },
      description: {
        en: "Some aspects of your case may be considered weak by the court",
        hi: "आपके मामले के कुछ पहलुओं को न्यायालय द्वारा कमजोर माना जा सकता है"
      },
      severity: "medium",
      impacts: [
        {
          en: "Potential cost penalties",
          hi: "संभावित लागत दंड"
        },
        {
          en: "Longer resolution time",
          hi: "लंबा समाधान समय"
        }
      ],
      riskFactors: [
        {
          en: "Incomplete documentation for some months",
          hi: "कुछ महीनों के लिए अधूरा दस्तावेजीकरण"
        },
        {
          en: "Verbal agreements without written proof",
          hi: "लिखित प्रमाण के बिना मौखिक समझौते"
        }
      ],
      recommendations: [
        {
          en: "Strengthen documentation before proceeding",
          hi: "आगे बढ़ने से पहले दस्तावेजीकरण को मजबूत करें"
        },
        {
          en: "Consider mediation as first option",
          hi: "पहले विकल्प के रूप में मध्यस्थता पर विचार करें"
        }
      ],
      educationalContent: {
        en: "A frivolous case is one that lacks legal merit or is filed primarily to harass. Courts may impose costs on parties filing such cases.",
        hi: "एक तुच्छ मामला वह है जिसमें कानूनी योग्यता का अभाव है या मुख्य रूप से परेशान करने के लिए दायर किया गया है। न्यायालय ऐसे मामले दर्ज करने वाले पक्षों पर लागत लगा सकते हैं।"
      }
    }
  ];

  const mockCaseStrength = {
    level: "moderate",
    score: 68,
    description: {
      en: "Your case has moderate strength with good documentation but some areas need improvement",
      hi: "आपके मामले में अच्छे दस्तावेजीकरण के साथ मध्यम शक्ति है लेकिन कुछ क्षेत्रों में सुधार की आवश्यकता है"
    }
  };

  const labels = {
    en: {
      title: 'Case Prediction Results',
      subtitle: 'AI-powered legal outcome analysis for your case',
      loading: 'Analyzing your case...',
      loadingSubtext: 'Our AI is reviewing legal precedents and case details',
      backToIntake: 'Back to Case Intake',
      errorTitle: 'Unable to Load Results',
      errorMessage: 'Please try again or contact support if the issue persists.',
      retry: 'Retry'
    },
    hi: {
      title: 'मामले की भविष्यवाणी परिणाम',
      subtitle: 'आपके मामले के लिए एआई-संचालित कानूनी परिणाम विश्लेषण',
      loading: 'आपके मामले का विश्लेषण कर रहे हैं...',
      loadingSubtext: 'हमारा एआई कानूनी मिसालों और मामले के विवरण की समीक्षा कर रहा है',
      backToIntake: 'केस इंटेक पर वापस',
      errorTitle: 'परिणाम लोड करने में असमर्थ',
      errorMessage: 'कृपया पुनः प्रयास करें या यदि समस्या बनी रहती है तो सहायता से संपर्क करें।',
      retry: 'पुनः प्रयास करें'
    }
  };

  // Check if user came from intake flow
  const caseData = location?.state?.caseData || mockPredictionData;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Brain" size={32} className="text-primary animate-pulse" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              {labels?.[currentLanguage]?.loading}
            </h2>
            <p className="text-muted-foreground max-w-md">
              {labels?.[currentLanguage]?.loadingSubtext}
            </p>
            <div className="flex items-center justify-center space-x-1 mt-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
            <button 
              onClick={() => navigate('/legal-intake-chatbot')}
              className="hover:text-primary transition-smooth"
            >
              {labels?.[currentLanguage]?.backToIntake}
            </button>
            <Icon name="ChevronRight" size={14} />
            <span>{labels?.[currentLanguage]?.title}</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {labels?.[currentLanguage]?.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {labels?.[currentLanguage]?.subtitle}
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <PredictionOverview 
              predictionData={caseData} 
            />
            
            <ExplainabilityPanel 
              reasoningFactors={mockReasoningFactors} 
            />
            
            <CostTimeEstimation 
              estimationData={mockEstimationData} 
            />
            
            <RecommendationsPanel 
              recommendations={mockRecommendations} 
            />
            
            <WarningIndicators 
              warnings={mockWarnings}
              caseStrength={mockCaseStrength}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ActionButtons 
              caseData={caseData} 
            />
            
            <TrustSignalBanner 
              variant="inline" 
            />
          </div>
        </div>
      </main>
      <TrustSignalBanner />
    </div>
  );
};

export default CasePredictionResults;