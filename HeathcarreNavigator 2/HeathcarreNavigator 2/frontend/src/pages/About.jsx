import React from 'react';
import { Target, Users, Award, TrendingUp, Heart, Shield, Zap, Globe } from 'lucide-react';
import Card from '../components/ui/Card';

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Our Mission",
      description: "To democratize healthcare access through AI-powered technology, making quality medical guidance available to everyone, everywhere, at any time."
    },
    {
      icon: <Users className="h-8 w-8 text-teal-600" />,
      title: "Patient-Centric",
      description: "Every feature we build puts patients first, ensuring intuitive interfaces, accurate results, and seamless healthcare experiences."
    },
    {
      icon: <Award className="h-8 w-8 text-green-600" />,
      title: "Clinical Excellence",
      description: "Our AI models are trained on vast medical datasets and validated by healthcare professionals to ensure the highest accuracy standards."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-purple-600" />,
      title: "Continuous Innovation",
      description: "We're constantly evolving our platform with the latest AI advancements and medical research to stay at the forefront of digital health."
    }
  ];

  const problems = [
    {
      title: "Healthcare Access Barriers",
      description: "Limited access to immediate medical consultation, especially in rural areas and during off-hours.",
      solution: "24/7 AI-powered symptom analysis and telemedicine connections",
      icon: <Globe className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Emergency Response Delays",
      description: "Critical time lost during medical emergencies due to inefficient ambulance dispatch systems.",
      solution: "Real-time GPS tracking and intelligent routing for fastest emergency response",
      icon: <Zap className="h-6 w-6 text-red-600" />
    },
    {
      title: "Information Overload",
      description: "Patients struggle to find reliable, personalized health information online.",
      solution: "AI-curated recommendations based on individual symptoms and medical history",
      icon: <Shield className="h-6 w-6 text-green-600" />
    }
  ];

  const keyFeatures = [
    "AI-powered symptom analysis with 99.2% accuracy",
    "Real-time ambulance tracking and dispatch",
    "Personalized doctor recommendations",
    "HIPAA-compliant data security",
    "24/7 emergency response system",
    "Integration with major healthcare providers"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              About HealthNav
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We're revolutionizing healthcare delivery through artificial intelligence, 
              making quality medical care accessible to everyone, anywhere, at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-xl text-gray-600">
              Driven by a commitment to improve healthcare outcomes through technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} hover className="text-center">
                <div className="mb-6 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Problems We Solve
            </h2>
            <p className="text-xl text-gray-600">
              Addressing critical gaps in the current healthcare system
            </p>
          </div>

          <div className="space-y-12">
            {problems.map((problem, index) => (
              <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <Card className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {problem.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {problem.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {problem.description}
                      </p>
                    </div>
                  </div>
                </Card>
                
                <Card className={`bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center space-x-3 mb-3">
                    <Heart className="h-6 w-6 text-green-600" />
                    <h4 className="text-lg font-semibold text-green-800">Our Solution</h4>
                  </div>
                  <p className="text-gray-700">
                    {problem.solution}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Key Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our comprehensive healthcare platform offers a complete suite of AI-powered 
                tools designed to enhance patient care and emergency response.
              </p>
              
              <ul className="space-y-4">
                {keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="bg-gradient-to-br from-blue-600 to-teal-600 text-white">
              <div className="text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">500,000+</h3>
                  <p className="text-blue-100">Lives Improved</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white bg-opacity-10 rounded-lg p-4">
                    <div className="text-xl font-bold">99.2%</div>
                    <div className="text-sm text-blue-100">Accuracy</div>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4">
                    <div className="text-xl font-bold">3 min</div>
                    <div className="text-sm text-blue-100">Avg Response</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600">
              Making a difference in healthcare delivery worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Global Reach</h3>
              <p className="text-gray-600">
                Serving patients across 50+ countries with localized healthcare insights and emergency services.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Award Winning</h3>
              <p className="text-gray-600">
                Recognized by leading healthcare organizations for innovation in AI-driven medical technology.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">HIPAA Compliant</h3>
              <p className="text-gray-600">
                Full compliance with healthcare privacy regulations, ensuring patient data security and trust.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;