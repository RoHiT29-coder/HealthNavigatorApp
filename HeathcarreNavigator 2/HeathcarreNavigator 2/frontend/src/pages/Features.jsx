import React, { useState } from 'react';
import { 
  Brain, 
  UserCheck, 
  Calendar, 
  FileText, 
  Shield, 
  Smartphone,
  Search,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(null);
  const [symptomCheckerOpen, setSymptomCheckerOpen] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const features = [
    {
      id: 'symptom-checker',
      icon: <Brain className="h-12 w-12 text-blue-600" />,
      title: "AI Symptom Checker",
      subtitle: "99.2% Clinical Accuracy",
      description: "Advanced machine learning algorithms analyze your symptoms using a comprehensive medical database of over 10,000 conditions.",
      benefits: [
        "Instant symptom analysis in under 30 seconds",
        "Personalized health recommendations",
        "Risk assessment and urgency levels",
        "Integration with medical history"
      ],
      demo: true
    },
    {
      id: 'doctor-recommendations',
      icon: <UserCheck className="h-12 w-12 text-teal-600" />,
      title: "Smart Doctor Recommendations",
      subtitle: "Find the Right Specialist",
      description: "AI-powered matching system connects you with the most suitable healthcare providers based on your condition, location, and preferences.",
      benefits: [
        "Specialist matching based on symptoms",
        "Real-time availability checking",
        "Patient reviews and ratings",
        "Insurance compatibility verification"
      ]
    },
    {
      id: 'appointment-booking',
      icon: <Calendar className="h-12 w-12 text-green-600" />,
      title: "Appointment Booking",
      subtitle: "Seamless Scheduling",
      description: "Integrated booking system that syncs with healthcare provider calendars for immediate appointment scheduling.",
      benefits: [
        "Real-time calendar integration",
        "Automated reminders and notifications",
        "Telemedicine appointment options",
        "Prescription refill scheduling"
      ]
    },
    {
      id: 'health-records',
      icon: <FileText className="h-12 w-12 text-purple-600" />,
      title: "Health Records Management",
      subtitle: "Centralized Medical History",
      description: "Secure, HIPAA-compliant platform for managing all your medical records, test results, and treatment history in one place.",
      benefits: [
        "Comprehensive medical timeline",
        "Secure document storage",
        "Easy sharing with healthcare providers",
        "Medication tracking and reminders"
      ]
    },
    {
      id: 'data-security',
      icon: <Shield className="h-12 w-12 text-red-600" />,
      title: "Data Security & Privacy",
      subtitle: "HIPAA Compliant Protection",
      description: "Enterprise-grade security measures ensure your personal health information is protected with end-to-end encryption.",
      benefits: [
        "End-to-end encryption",
        "HIPAA compliance certification",
        "Multi-factor authentication",
        "Regular security audits"
      ]
    },
    {
      id: 'mobile-app',
      icon: <Smartphone className="h-12 w-12 text-orange-600" />,
      title: "Mobile Application",
      subtitle: "Healthcare On-the-Go",
      description: "Full-featured mobile app with offline capabilities, push notifications, and seamless synchronization across devices.",
      benefits: [
        "Offline symptom checking",
        "Push notification alerts",
        "Cross-device synchronization",
        "Emergency contact integration"
      ]
    }
  ];

  const commonSymptoms = [
    "Headache", "Fever", "Cough", "Nausea", "Fatigue", 
    "Dizziness", "Chest Pain", "Shortness of Breath", 
    "Abdominal Pain", "Joint Pain"
  ];

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const analyzeSymptoms = async () => {
    const symptomsToSend = selectedSymptoms;

    console.log("➡️ Sending to backend:", symptomsToSend);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: symptomsToSend }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || response.statusText);
      }

      const data = await response.json();
      alert(`Predicted Disease: ${data.prediction}`);
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setSymptomCheckerOpen(false);
      setSelectedSymptoms([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Healthcare Features
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Discover how our AI-powered platform transforms healthcare delivery with 
            cutting-edge features designed for patients and providers alike.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card 
                key={feature.id} 
                hover 
                className="text-center cursor-pointer"
                onClick={() => setActiveFeature(feature)}
              >
                <div className="mb-6 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-blue-600 font-medium mb-3">
                  {feature.subtitle}
                </p>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  {feature.benefits.slice(0, 2).map((benefit, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (feature.demo) {
                      setSymptomCheckerOpen(true);
                    } else {
                      setActiveFeature(feature);
                    }
                  }}
                >
                  {feature.demo ? 'Try Demo' : 'Learn More'}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Experience AI-Powered Healthcare
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Try our symptom checker to see how AI can help you make informed healthcare decisions.
          </p>
          
          <Button 
            size="lg" 
            onClick={() => setSymptomCheckerOpen(true)}
            className="mb-8"
          >
            <Search className="mr-2 h-5 w-5" />
            Start Symptom Check Demo
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Instant Results</h3>
              <p className="text-gray-600">Get preliminary diagnosis in under 30 seconds</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Clinical Accuracy</h3>
              <p className="text-gray-600">99.2% accuracy validated by medical professionals</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Local Providers</h3>
              <p className="text-gray-600">Find nearby specialists and urgent care centers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Symptom Checker Demo Modal */}
      {symptomCheckerOpen && (
        <Modal 
          isOpen={symptomCheckerOpen} 
          onClose={() => setSymptomCheckerOpen(false)}
          title="AI Symptom Checker Demo"
          size="lg"
        >
          <div>
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-blue-600 mr-2" />
                <p className="text-sm text-blue-800">
                  This is a demonstration only. For actual medical concerns, please consult with a healthcare professional.
                </p>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Select your symptoms:
            </h4>
            
            <div className="grid grid-cols-2 gap-2 mb-6">
              {commonSymptoms.map((symptom) => (
                <button
                  key={symptom}
                  onClick={() => handleSymptomToggle(symptom)}
                  className={`p-3 text-sm border rounded-lg transition-all duration-200 ${
                    selectedSymptoms.includes(symptom)
                      ? 'bg-blue-100 border-blue-300 text-blue-800'
                      : 'bg-white border-gray-300 text-gray-600 hover:border-blue-300'
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>

            {selectedSymptoms.length > 0 && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-2">Selected symptoms:</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <span 
                      key={symptom}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button 
                onClick={analyzeSymptoms}
                disabled={selectedSymptoms.length === 0}
                className="flex-1"
              >
                <Brain className="mr-2 h-4 w-4" />
                Analyze Symptoms
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSymptomCheckerOpen(false);
                  setSelectedSymptoms([]);
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Features;
