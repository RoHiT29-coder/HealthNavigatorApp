import React, { useState } from 'react';
import { 
  Search, 
  Brain, 
  UserCheck, 
  Calendar, 
  CheckCircle,
  ArrowRight,
  Play,
  Clock,
  Shield,
  Truck
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'symptoms',
      icon: <Search className="h-8 w-8 text-blue-600" />,
      title: "Describe Your Symptoms",
      subtitle: "Simple & Intuitive Input",
      description: "Start by describing your symptoms in your own words. Our AI understands natural language and medical terminology.",
      details: [
        "Type symptoms in plain English",
        "Select from common symptom categories",
        "Add symptom duration and severity",
        "Include relevant medical history"
      ],
      time: "30 seconds"
    },
    {
      id: 'analysis',
      icon: <Brain className="h-8 w-8 text-purple-600" />,
      title: "AI Analysis & Processing",
      subtitle: "Advanced Medical Intelligence",
      description: "Our AI analyzes your symptoms using medical databases and machine learning algorithms trained on millions of cases.",
      details: [
        "Natural language processing",
        "Medical database cross-referencing",
        "Risk assessment algorithms",
        "Confidence scoring system"
      ],
      time: "15 seconds"
    },
    {
      id: 'recommendations',
      icon: <UserCheck className="h-8 w-8 text-teal-600" />,
      title: "Get Recommendations",
      subtitle: "Personalized Healthcare Guidance",
      description: "Receive personalized recommendations including potential conditions, urgency level, and suggested next steps.",
      details: [
        "Potential condition matches",
        "Urgency and severity assessment",
        "Recommended care level",
        "When to seek immediate help"
      ],
      time: "Instant"
    },
    {
      id: 'action',
      icon: <Calendar className="h-8 w-8 text-green-600" />,
      title: "Take Action",
      subtitle: "Connect with Care Providers",
      description: "Based on the analysis, book appointments, find nearby providers, or access emergency services directly from the platform.",
      details: [
        "Book specialist appointments",
        "Find nearby healthcare facilities",
        "Access telemedicine consultations",
        "Call emergency services if needed"
      ],
      time: "2-5 minutes"
    }
  ];

  const userJourneys = [
    {
      type: "Routine Check",
      icon: <Search className="h-6 w-6" />,
      scenario: "Minor symptoms, low urgency",
      path: "Symptom Check → AI Analysis → Doctor Recommendation → Book Appointment",
      outcome: "Scheduled appointment with family doctor within 2 days"
    },
    {
      type: "Urgent Care",
      icon: <Clock className="h-6 w-6" />,
      scenario: "Moderate symptoms, higher urgency", 
      path: "Symptom Check → AI Analysis → Urgent Care → Same-day Booking",
      outcome: "Same-day appointment at urgent care facility"
    },
    {
      type: "Emergency",
      icon: <Truck className="h-6 w-6" />,
      scenario: "Severe symptoms, immediate attention",
      path: "Symptom Check → Emergency Alert → Ambulance Dispatch → Hospital",
      outcome: "Ambulance dispatched within 5 minutes"
    }
  ];

  const features = [
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: "Privacy Protected",
      description: "All data is HIPAA compliant and encrypted"
    },
    {
      icon: <Clock className="h-6 w-6 text-green-600" />,
      title: "24/7 Availability", 
      description: "Access healthcare guidance anytime"
    },
    {
      icon: <Brain className="h-6 w-6 text-purple-600" />,
      title: "AI-Powered",
      description: "99.2% accuracy with continuous learning"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              How HealthNav Works
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Discover how our AI-powered platform transforms your health concerns 
              into actionable insights and connects you with the right care.
            </p>
            
            <div className="flex justify-center">
              <Button size="lg" className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-xl px-8 py-3 shadow-lg hover:scale-105 hover:bg-gradient-to-br transition duration-200">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo Video
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Simple 4-Step Process
            </h2>
            <p className="text-xl text-gray-600">
              From symptoms to solutions in under 3 minutes
            </p>
          </div>

          {/* Interactive Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`text-center cursor-pointer transition-all duration-300 ${
                  activeStep === index ? 'transform scale-105' : ''
                }`}
                onClick={() => setActiveStep(index)}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
                  activeStep === index 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}>
                  {step.icon}
                </div>
                <h3 className={`font-semibold mb-2 ${
                  activeStep === index ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  Step {index + 1}
                </h3>
                <p className="text-sm text-gray-600">{step.title}</p>
                <div className="text-xs text-blue-600 font-medium mt-2">
                  {step.time}
                </div>
              </div>
            ))}
          </div>

          {/* Active Step Details */}
          <Card className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-blue-600 font-medium">
                      {steps[activeStep].subtitle}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">
                  {steps[activeStep].description}
                </p>
                
                <ul className="space-y-3">
                  {steps[activeStep].details.map((detail, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg p-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                    {steps[activeStep].icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Estimated Time
                  </h4>
                  <p className="text-2xl font-bold text-blue-600 mb-4">
                    {steps[activeStep].time}
                  </p>
                  <p className="text-sm text-gray-600">
                    Average completion time based on user interactions
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* User Journeys */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Different Health Scenarios
            </h2>
            <p className="text-xl text-gray-600">
              See how the platform adapts to different urgency levels and health needs
            </p>
          </div>

          <div className="space-y-8">
            {userJourneys.map((journey, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                  <div className="text-center lg:text-left">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto lg:mx-0 mb-3 text-blue-600">
                      {journey.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {journey.type}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {journey.scenario}
                    </p>
                  </div>
                  
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-center lg:justify-start space-x-2 text-sm">
                      {journey.path.split(' → ').map((step, idx, arr) => (
                        <React.Fragment key={idx}>
                          <span className="px-3 py-1 bg-gray-100 rounded-full text-gray-700 whitespace-nowrap">
                            {step}
                          </span>
                          {idx < arr.length - 1 && (
                            <ArrowRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-center lg:text-right">
                    <div className="inline-flex items-center px-3 py-2 bg-green-100 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm font-medium text-green-800">
                        {journey.outcome}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose HealthNav
            </h2>
            <p className="text-xl text-gray-600">
              Built with security, accuracy, and accessibility in mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center">
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the future of healthcare navigation. Start with a free symptom check today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-xl px-8 py-3 shadow-lg hover:scale-105 hover:bg-gradient-to-br transition duration-200">
              <Search className="mr-2 h-5 w-5" />
              Start Symptom Check
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;