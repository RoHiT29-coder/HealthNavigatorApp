import React from 'react';
import { 
  Brain, 
  Database, 
  MapPin, 
  Shield, 
  Zap,
  Code,
  Cloud,
  Smartphone,
  Activity,
  Users,
  Lock,
  Wifi
} from 'lucide-react';
import Card from '../components/ui/Card';

const Technology = () => {
  const technologies = [
    {
      icon: <Brain className="h-12 w-12 text-blue-600" />,
      title: "Natural Language Processing",
      subtitle: "Advanced AI Understanding",
      description: "Our NLP models process and understand complex medical terminology, patient descriptions, and symptom patterns with human-like comprehension.",
      features: [
        "Medical terminology recognition",
        "Multi-language symptom processing",
        "Context-aware interpretation",
        "Continuous learning algorithms"
      ],
      accuracy: "99.2%",
      category: "AI/ML"
    },
    {
      icon: <Database className="h-12 w-12 text-teal-600" />,
      title: "Machine Learning Classifiers",
      subtitle: "Intelligent Decision Making",
      description: "Advanced ML algorithms trained on millions of medical cases to provide accurate diagnosis suggestions and treatment recommendations.",
      features: [
        "Deep neural networks",
        "Ensemble learning methods",
        "Real-time model updates",
        "Clinical validation protocols"
      ],
      accuracy: "98.7%",
      category: "AI/ML"
    },
    {
      icon: <Activity className="h-12 w-12 text-green-600" />,
      title: "Recommendation Engine",
      subtitle: "Personalized Healthcare",
      description: "Smart recommendation system that matches patients with the most suitable healthcare providers based on multiple factors and preferences.",
      features: [
        "Provider specialization matching",
        "Location-based recommendations",
        "Insurance compatibility",
        "Patient review integration"
      ],
      accuracy: "97.5%",
      category: "Recommendation"
    },
    {
      icon: <MapPin className="h-12 w-12 text-red-600" />,
      title: "Geolocation APIs",
      subtitle: "Real-time Location Services",
      description: "Integrated GPS and mapping services for precise ambulance tracking, hospital location, and emergency response coordination.",
      features: [
        "Real-time GPS tracking",
        "Route optimization",
        "Traffic-aware navigation",
        "Emergency service integration"
      ],
      accuracy: "99.9%",
      category: "Location"
    },
    {
      icon: <Shield className="h-12 w-12 text-purple-600" />,
      title: "Security & Privacy",
      subtitle: "HIPAA Compliant Protection",
      description: "Enterprise-grade security infrastructure ensuring complete patient data protection and regulatory compliance.",
      features: [
        "End-to-end encryption",
        "Multi-factor authentication",
        "Regular security audits",
        "Compliance monitoring"
      ],
      accuracy: "100%",
      category: "Security"
    },
    {
      icon: <Cloud className="h-12 w-12 text-orange-600" />,
      title: "Cloud Infrastructure",
      subtitle: "Scalable & Reliable",
      description: "Robust cloud-native architecture designed for high availability, scalability, and global accessibility.",
      features: [
        "Auto-scaling capabilities",
        "Global CDN deployment",
        "99.99% uptime guarantee",
        "Disaster recovery protocols"
      ],
      accuracy: "99.99%",
      category: "Infrastructure"
    }
  ];

  const architectureLayers = [
    {
      layer: "User Interface Layer",
      description: "Responsive web and mobile applications",
      technologies: ["React", "React Native", "Progressive Web App", "Responsive Design"],
      icon: <Smartphone className="h-6 w-6" />
    },
    {
      layer: "API Gateway Layer", 
      description: "Secure API management and routing",
      technologies: ["RESTful APIs", "GraphQL", "OAuth 2.0", "Rate Limiting"],
      icon: <Wifi className="h-6 w-6" />
    },
    {
      layer: "Business Logic Layer",
      description: "Core healthcare processing algorithms",
      technologies: ["Node.js", "Python", "TensorFlow", "PyTorch"],
      icon: <Code className="h-6 w-6" />
    },
    {
      layer: "Data Layer",
      description: "Secure data storage and management",
      technologies: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
      icon: <Database className="h-6 w-6" />
    }
  ];

  const integrations = [
    { name: "Epic EMR", category: "Healthcare Records" },
    { name: "Cerner", category: "Healthcare Records" },
    { name: "Google Maps API", category: "Location Services" },
    { name: "Twilio", category: "Communications" },
    { name: "Stripe", category: "Payments" },
    { name: "AWS", category: "Cloud Infrastructure" },
    { name: "FDA Database", category: "Medical Data" },
    { name: "HL7 FHIR", category: "Healthcare Standards" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Advanced Healthcare Technology
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Discover the cutting-edge technologies powering our AI-driven healthcare platform, 
              from machine learning algorithms to secure cloud infrastructure.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">99.2%</div>
                <div className="text-blue-200 text-sm">AI Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">50ms</div>
                <div className="text-blue-200 text-sm">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">99.99%</div>
                <div className="text-blue-200 text-sm">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">256-bit</div>
                <div className="text-blue-200 text-sm">Encryption</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technologies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Core Technologies
            </h2>
            <p className="text-xl text-gray-600">
              Explore the advanced technologies that make our platform intelligent and reliable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <Card key={index} hover className="h-full">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>{tech.icon}</div>
                    <span className="text-sm px-3 py-1 bg-gray-100 rounded-full text-gray-600">
                      {tech.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {tech.title}
                  </h3>
                  <p className="text-blue-600 font-medium text-sm mb-3">
                    {tech.subtitle}
                  </p>
                </div>

                <p className="text-gray-600 mb-6">
                  {tech.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {tech.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Accuracy Rate</span>
                    <span className="font-bold text-green-600">{tech.accuracy}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              System Architecture
            </h2>
            <p className="text-xl text-gray-600">
              Scalable, secure, and efficient multi-layer architecture
            </p>
          </div>

          <div className="space-y-4">
            {architectureLayers.map((layer, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-6 text-blue-600">
                    {layer.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="mb-2 md:mb-0">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {layer.layer}
                        </h3>
                        <p className="text-gray-600">
                          {layer.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {layer.technologies.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Platform Integrations
            </h2>
            <p className="text-xl text-gray-600">
              Seamlessly integrated with leading healthcare and technology providers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <Card key={index} className="text-center">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {integration.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {integration.category}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Security & Compliance
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Built with enterprise-grade security and full compliance with healthcare regulations 
                to protect patient data and maintain trust.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">HIPAA Compliance</h3>
                    <p className="text-gray-600 text-sm">Full compliance with Health Insurance Portability and Accountability Act</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Lock className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">End-to-End Encryption</h3>
                    <p className="text-gray-600 text-sm">256-bit AES encryption for data at rest and in transit</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Users className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Access Controls</h3>
                    <p className="text-gray-600 text-sm">Role-based access control with multi-factor authentication</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <div className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-6">Security Certifications</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white bg-opacity-10 rounded-lg p-4">
                    <div className="text-lg font-semibold">SOC 2</div>
                    <div className="text-sm text-blue-100">Type II Compliant</div>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4">
                    <div className="text-lg font-semibold">ISO 27001</div>
                    <div className="text-sm text-blue-100">Certified</div>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4">
                    <div className="text-lg font-semibold">GDPR</div>
                    <div className="text-sm text-blue-100">Compliant</div>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-lg p-4">
                    <div className="text-lg font-semibold">FDA</div>
                    <div className="text-sm text-blue-100">Registered</div>
                  </div>
                </div>
                
                <p className="text-blue-100 text-sm">
                  Regular third-party security audits and penetration testing ensure ongoing compliance
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;