import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  MapPin, 
  Clock, 
  Phone, 
  Navigation, 
  AlertTriangle,
  CheckCircle,
  User,
  Heart,
  Activity
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

const Ambulance = () => {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [ambulanceStatus, setAmbulanceStatus] = useState('idle');
  const [eta, setEta] = useState(null);
  const [emergencyType, setEmergencyType] = useState('');

  const emergencyTypes = [
    { id: 'cardiac', name: 'Cardiac Emergency', icon: <Heart className="h-5 w-5" />, priority: 'Critical' },
    { id: 'trauma', name: 'Trauma/Accident', icon: <AlertTriangle className="h-5 w-5" />, priority: 'Critical' },
    { id: 'respiratory', name: 'Breathing Problems', icon: <Activity className="h-5 w-5" />, priority: 'High' },
    { id: 'stroke', name: 'Stroke Symptoms', icon: <User className="h-5 w-5" />, priority: 'Critical' },
    { id: 'other', name: 'Other Emergency', icon: <AlertTriangle className="h-5 w-5" />, priority: 'Medium' }
  ];

  const ambulanceData = [
    { id: 'AMB-001', location: '2.1 miles away', eta: '7 min', status: 'Available', crew: 'Paramedic Team A' },
    { id: 'AMB-003', location: '3.4 miles away', eta: '12 min', status: 'Available', crew: 'Paramedic Team C' },
    { id: 'AMB-005', location: '4.8 miles away', eta: '15 min', status: 'Available', crew: 'EMT Team E' },
  ];

  const handleEmergencyRequest = (type) => {
    setEmergencyType(type);
    setEmergencyActive(true);
    setAmbulanceStatus('dispatching');
    
    // Simulate ambulance dispatch process
    setTimeout(() => {
      setAmbulanceStatus('dispatched');
      setEta('7 minutes');
    }, 2000);

    setTimeout(() => {
      setAmbulanceStatus('en-route');
      setEta('5 minutes');
    }, 5000);
  };

  const cancelEmergency = () => {
    setEmergencyActive(false);
    setAmbulanceStatus('idle');
    setEta(null);
    setEmergencyType('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'dispatching': return 'text-yellow-600 bg-yellow-100';
      case 'dispatched': return 'text-blue-600 bg-blue-100';
      case 'en-route': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'dispatching': return 'Finding nearest ambulance...';
      case 'dispatched': return 'Ambulance dispatched';
      case 'en-route': return 'Ambulance en route';
      default: return 'Ready for emergency';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Emergency Status Banner */}
      {emergencyActive && (
        <div className="bg-red-600 text-white py-3 sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="animate-pulse">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-semibold">EMERGENCY ACTIVE</span>
                  <span className="ml-2 text-red-200">ID: EMG-2025-001</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span>ETA: {eta || 'Calculating...'}</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-white text-white hover:bg-white hover:text-red-600"
                  onClick={cancelEmergency}
                >
                  Cancel Request
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Emergency Ambulance Services
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              24/7 emergency response with real-time GPS tracking, 
              professional medical crews, and direct hospital coordination.
            </p>
          </div>

          {!emergencyActive ? (
            <div className="max-w-2xl mx-auto">
              <Card className="bg-white text-gray-900 p-8">
                <h2 className="text-2xl font-bold text-center mb-6 text-red-600">
                  Emergency Situation?
                </h2>
                <p className="text-center text-gray-600 mb-8">
                  Select the type of emergency to dispatch the nearest available ambulance
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {emergencyTypes.slice(0, 4).map((type) => (
                    <Button
                      key={type.id}
                      variant="outline"
                      className="h-16 flex items-center justify-start space-x-3 text-left border-red-200 hover:border-red-400 hover:bg-red-50"
                      onClick={() => handleEmergencyRequest(type.id)}
                    >
                      <div className="text-red-600">
                        {type.icon}
                      </div>
                      <div>
                        <div className="font-medium">{type.name}</div>
                        <div className="text-sm text-gray-500">Priority: {type.priority}</div>
                      </div>
                    </Button>
                  ))}
                </div>

                <Button
                  variant="emergency"
                  size="lg"
                  className="w-full animate-pulse hover:animate-none"
                  onClick={() => handleEmergencyRequest('general')}
                >
                  <Truck className="mr-2 h-6 w-6" />
                  CALL AMBULANCE NOW
                </Button>
              </Card>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <Card className="bg-white text-gray-900 p-8">
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(ambulanceStatus)}`}>
                    <Clock className="mr-2 h-4 w-4" />
                    {getStatusText(ambulanceStatus)}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium">Ambulance ID:</span>
                    <span>AMB-001</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium">ETA:</span>
                    <span className="text-green-600 font-bold">{eta || 'Calculating...'}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="font-medium">Crew:</span>
                    <span>Paramedic Team A</span>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Live Map Placeholder */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Real-time GPS Tracking
                </h3>
                <p className="text-gray-600 mb-4">
                  Interactive map showing ambulance location and optimal route
                </p>
                <div className="text-sm text-gray-500">
                  {emergencyActive ? 'Tracking active ambulance...' : 'Map will display during active emergency'}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Available Ambulances */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nearby Ambulances
            </h2>
            <p className="text-xl text-gray-600">
              Real-time availability and location of emergency vehicles in your area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ambulanceData.map((ambulance) => (
              <Card key={ambulance.id} className="text-center">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Truck className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2">{ambulance.id}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center justify-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{ambulance.location}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>ETA: {ambulance.eta}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{ambulance.crew}</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    {ambulance.status}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Emergency Contacts
            </h2>
            <p className="text-xl text-gray-600">
              Important numbers to keep handy for different emergency situations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Ambulance Services</h3>
              <p className="text-2xl font-bold text-red-600">1066</p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">HealthNav Emergency</h3>
              <p className="text-xl font-bold text-blue-600">+91 XX-XXXX-XXXX</p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Poison Control</h3>
              <p className="text-xl font-bold text-green-600">1-800-222-1222</p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Mental Health Crisis</h3>
              <p className="text-xl font-bold text-purple-600">14416</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ambulance;