import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  UserCheck,
  Truck,
  Shield,
  Heart,
  Brain,
  MapPin,
  Clock,
  Star,
  Users,
  Award,
  TrendingUp,
} from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const Home = () => {
  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI Symptom Checker",
      description:
        "Advanced ML algorithms analyze your symptoms for accurate preliminary diagnosis",
    },
    {
      icon: <UserCheck className="h-8 w-8 text-teal-600" />,
      title: "Doctor Recommendations",
      description:
        "Find the best specialists based on your condition and location",
    },
    {
      icon: <Truck className="h-8 w-8 text-red-600" />,
      title: "Emergency Ambulance",
      description: "Instant ambulance dispatch with real-time GPS tracking",
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Secure Data Management",
      description: "HIPAA-compliant patient data protection and management",
    },
  ];

  const stats = [
    {
      number: "500K+",
      label: "Patients Helped",
      icon: <Users className="h-6 w-6" />,
    },
    {
      number: "15K+",
      label: "Healthcare Providers",
      icon: <UserCheck className="h-6 w-6" />,
    },
    {
      number: "99.2%",
      label: "Accuracy Rate",
      icon: <Award className="h-6 w-6" />,
    },
    {
      number: "24/7",
      label: "Emergency Support",
      icon: <Clock className="h-6 w-6" />,
    },
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Emergency Medicine Physician",
      content:
        "HealthNav AI has transformed how we handle emergency cases. The accuracy is remarkable.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Patient",
      content:
        "Got immediate help when I needed it most. The ambulance arrived in just 8 minutes!",
      rating: 5,
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Family Medicine",
      content:
        "The AI recommendations align perfectly with clinical protocols. Impressive technology.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="text-white relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: 'url("/hero.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                AI-Driven Healthcare
                <span className="text-teal-300 block">Navigator</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Revolutionary healthcare platform powered by artificial
                intelligence. Get instant symptom analysis, find the right
                doctors, and access emergency services with just a few clicks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/features">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                  >
                    <Search className="mr-2 h-5 w-5" />
                    Start Symptom Check
                  </Button>
                </Link>
                <Link to="/features">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto border-white text-white bg-blue-600 rounded-lg hover:shadow-xl hover:bg-teal-500 hover:text-white transition-all duration-200"
                  >
                    <UserCheck className="mr-2 h-5 w-5" />
                    Find a Doctor
                  </Button>
                </Link>
                <Link to="/ambulance">
                  <Button
                    variant="emergency"
                    size="lg"
                    className="w-full sm:w-auto bg-red-600 text-white animate-pulse hover:animate-none hover:bg-red-700 transition duration-200"
                  >
                    <Truck className="mr-2 h-5 w-5" />
                    Request Ambulance
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Visualization */}
            <div className="hidden lg:block">
              <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center">
                    <Heart className="h-12 w-12 mx-auto mb-2 text-red-300" />
                    <p className="text-sm">Heart Rate</p>
                    <p className="text-2xl font-bold">72 BPM</p>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center">
                    <Brain className="h-12 w-12 mx-auto mb-2 text-purple-300" />
                    <p className="text-sm">AI Analysis</p>
                    <p className="text-2xl font-bold">98%</p>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-6 text-center col-span-2">
                    <MapPin className="h-12 w-12 mx-auto mb-2 text-green-300" />
                    <p className="text-sm">Nearest Hospital</p>
                    <p className="text-lg font-bold">2.3 miles away</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3 text-blue-600">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-sm lg:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Revolutionizing Healthcare Access
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform combines cutting-edge technology with
              healthcare expertise to provide instant, accurate, and accessible
              medical guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center">
                <div className="mb-6 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/features">
              <Button size="lg">Explore All Features</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-xl text-gray-600">
              See what doctors and patients are saying about HealthNav
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Experience Smart Healthcare?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust HealthNav for their healthcare
            needs. Get started with your symptom check today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/features">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-xl px-8 py-3 shadow-lg hover:scale-105 hover:bg-gradient-to-br transition duration-200"
              >
                Get Started Free
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                size="lg"
                className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-xl px-8 py-3 shadow-lg hover:scale-105 hover:bg-gradient-to-br transition duration-200"
              >
                Schedule Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
