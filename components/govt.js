"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import {
  Star,
  MapPin,
  Users,
  ShoppingBag,
  ChevronRight,
  X,
  Search,
  Award,
  DollarSign,
  Eye,
  Settings,
  LogOut,
  BarChart3,
  TrendingUp,
  Download,
} from 'lucide-react';

import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

import govtHero from '../public/images/govt-hero.jpg';
import govtOfficial1 from '../public/images/govt-official-1.jpg';
import govtOfficial2 from '../public/images/govt-official-2.jpg';
import aiGovtAssistant from '../public/images/ai-assistant.jpg';

import Gnavbar from './GNavbar';

const Govt = () => {
  const [selectedFilter, setSelectedFilter] = useState('month');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiPanelOpen, setAiPanelOpen] = useState(false);

  // State and messages for the AI chat bubble
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const aiMessages = [
    'How may I help you?',
    'Let me navigate you through the dashboard.',
    'Need help analyzing the data?',
    'Ask me for a quick report summary!',
  ];

  // Mock Data
  const summaryStats = [
    { title: "Total Verified Artisans", value: "1,247", change: "+12%", icon: <Users className="h-8 w-8 text-yellow-600" />, color: "bg-yellow-100" },
    { title: "Total Products Sold", value: "8,456", change: "+18%", icon: <ShoppingBag className="h-8 w-8 text-emerald-600" />, color: "bg-emerald-100" },
    { title: "Total Revenue Generated", value: "₹45.2L", change: "+25%", icon: <DollarSign className="h-8 w-8 text-blue-600" />, color: "bg-blue-100" },
    { title: "Total Tourist Searches", value: "23,891", change: "+8%", icon: <Eye className="h-8 w-8 text-purple-600" />, color: "bg-purple-100" }
  ];

  const verifiedArtisans = [
    { id: 1, name: "Priya Kumari", photo: govtOfficial1, location: "Khunti", productsSold: 145, revenue: "₹2.3L", rating: 4.9, craft: "Pottery" },
    { id: 2, name: "Ravi Singh", photo: govtOfficial2, location: "Bokaro", productsSold: 132, revenue: "₹1.8L", rating: 4.8, craft: "Bamboo" },
    { id: 3, name: "Sunita Devi", photo: govtOfficial1, location: "Hazaribagh", productsSold: 98, revenue: "₹1.5L", rating: 4.9, craft: "Textiles" },
    { id: 4, name: "Manoj Kumar", photo: govtOfficial2, location: "Giridih", productsSold: 156, revenue: "₹2.1L", rating: 4.7, craft: "Jewelry" },
    { id: 5, name: "Lakshmi Rani", photo: govtOfficial1, location: "Ranchi", productsSold: 123, revenue: "₹1.9L", rating: 4.8, craft: "Pottery" },
    { id: 6, name: "Suresh Mahto", photo: govtOfficial2, location: "Dhanbad", productsSold: 89, revenue: "₹1.2L", rating: 4.6, craft: "Bamboo" }
  ];

  const touristSearchData = [
    { place: "Netarhat", searches: 4500 },
    { place: "Betla National Park", searches: 3800 },
    { place: "Hazaribagh Wildlife", searches: 3200 },
    { place: "Ranchi Falls", searches: 2900 },
    { place: "Deoghar Temple", searches: 5200 },
    { place: "Parasnath Hill", searches: 2800 }
  ];

  const monthlyTrends = [
    { month: "Jan", tourists: 18500, revenue: 38.2 },
    { month: "Feb", tourists: 19200, revenue: 41.5 },
    { month: "Mar", tourists: 20800, revenue: 43.8 },
    { month: "Apr", tourists: 22100, revenue: 44.2 },
    { month: "May", tourists: 23400, revenue: 45.1 },
    { month: "Jun", tourists: 23891, revenue: 45.2 }
  ];

  const artisanTableData = [
    { name: "Priya Kumari", location: "Khunti", productsSold: 145, rating: 4.9, status: "Verified" },
    { name: "Ravi Singh", location: "Bokaro", productsSold: 132, rating: 4.8, status: "Verified" },
    { name: "Sunita Devi", location: "Hazaribagh", productsSold: 98, rating: 4.9, status: "Verified" },
    { name: "Manoj Kumar", location: "Giridih", productsSold: 156, rating: 4.7, status: "Verified" },
    { name: "Lakshmi Rani", location: "Ranchi", productsSold: 123, rating: 4.8, status: "Verified" },
    { name: "Suresh Mahto", location: "Dhanbad", productsSold: 89, rating: 4.6, status: "Pending" },
    { name: "Meera Devi", location: "Jamshedpur", productsSold: 76, rating: 4.5, status: "Verified" },
    { name: "Ramesh Singh", location: "Gumla", productsSold: 67, rating: 4.4, status: "Pending" }
  ];

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gov-ar-revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".gov-ar-scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Logic for cycling AI messages
  useEffect(() => {
    if (aiPanelOpen) return;

    const intervalId = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % aiMessages.length);
    }, 15000);

    return () => clearInterval(intervalId);
  }, [aiPanelOpen, aiMessages.length]);

  const filteredSearchData = touristSearchData.filter(item =>
    item.place.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Gnavbar/>

        <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${govtHero.src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
          <div className="relative z-10 container mx-auto px-6 text-center">
            <div className="gov-ar-scroll-reveal max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
                Government <span className="text-yellow-400">Dashboard</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                Manage and analyze artisan activities &amp; tourist trends
              </p>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">
                Comprehensive insights into Jharkhand's tourism and artisan ecosystem, enabling data-driven decisions.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 gov-ar-scroll-reveal">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Dashboard Overview</h2>
              <p className="text-xl text-gray-600">Key metrics and performance indicators</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {summaryStats.map((stat, index) => (
                <Card
                  key={index}
                  className="gov-ar-scroll-reveal transition-transform transform hover:-translate-y-2 bg-gray-50"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-full ${stat.color}`}>
                        {stat.icon}
                      </div>
                      <span className="text-green-600 text-sm font-semibold bg-green-100 px-2 py-1 rounded">
                        {stat.change}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-600 mb-2">{stat.title}</h3>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50" id="artisans">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 gov-ar-scroll-reveal">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Artisan Analytics</h2>
              <p className="text-xl text-gray-600">Performance insights of verified artisans</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {verifiedArtisans.map((artisan, index) => (
                <div
                  key={artisan.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-xl gov-ar-scroll-reveal"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="relative h-48 overflow-hidden group">
                    <Image
                      src={artisan.photo}
                      alt={artisan.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      {artisan.rating}
                    </div>
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
                      <Award className="h-3 w-3 inline mr-1" />
                      Verified
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{artisan.name}</h3>
                    <p className="text-yellow-600 font-semibold mb-2">{artisan.craft} Specialist</p>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      {artisan.location}
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-yellow-600">{artisan.productsSold}</div>
                        <div className="text-xs text-gray-600">Products Sold</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-yellow-600">{artisan.revenue}</div>
                        <div className="text-xs text-gray-600">Revenue</div>
                      </div>
                    </div>
                    <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white group">
                      View Details
                      <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white" id="tourism">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 gov-ar-scroll-reveal">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Tourist Analytics</h2>
              <p className="text-xl text-gray-600">Popular destinations and search trends</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 mb-8 gov-ar-scroll-reveal">
              <div className="flex space-x-2">
                <Button
                  variant={selectedFilter === 'month' ? 'default' : 'outline'}
                  onClick={() => setSelectedFilter('month')}
                  className={selectedFilter === 'month' ? 'bg-yellow-600 text-white' : 'border-yellow-600 text-yellow-600'}
                >
                  Month
                </Button>
                <Button
                  variant={selectedFilter === 'year' ? 'default' : 'outline'}
                  onClick={() => setSelectedFilter('year')}
                  className={selectedFilter === 'year' ? 'bg-yellow-600 text-white' : 'border-yellow-600 text-yellow-600'}
                >
                  Year
                </Button>
              </div>
              <div className="flex space-x-2 flex-1">
                <Input
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-8 gov-ar-scroll-reveal">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-yellow-600" />
                    Top Searched Places
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={filteredSearchData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="place" angle={-45} textAnchor="end" height={80} interval={0} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="searches" fill="#D97706" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-yellow-600" />
                    Monthly Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="tourists" stroke="#D97706" strokeWidth={3} />
                      <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50" id="dashboard">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 gov-ar-scroll-reveal">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Artisan Directory</h2>
              <p className="text-xl text-gray-600">Comprehensive listing of registered artisans</p>
            </div>
            <Card className="gov-ar-scroll-reveal overflow-hidden">
              <CardHeader className="bg-gray-100">
                <div className="flex justify-between items-center">
                  <CardTitle>Artisan Data Table</CardTitle>
                  <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                    <Download className="h-4 w-4 mr-2" />
                    Export Data
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products Sold</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {artisanTableData.map((artisan, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-900">{artisan.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-gray-600">
                              <MapPin className="h-4 w-4 mr-1" />
                              {artisan.location}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-gray-900 font-medium">{artisan.productsSold}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                              <span className="font-medium">{artisan.rating}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${artisan.status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {artisan.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <footer className="bg-gray-800 text-white py-16">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-yellow-400">Jharkhand Tourism</h3>
                <p className="leading-relaxed opacity-90">
                  Government dashboard for managing tourism initiatives and supporting local artisans.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 opacity-90">
                  <li><a href="#dashboard" className="hover:text-yellow-400 transition-colors">Dashboard</a></li>
                  <li><a href="#artisans" className="hover:text-yellow-400 transition-colors">Analytics</a></li>
                  <li><a href="#tourism" className="hover:text-yellow-400 transition-colors">Reports</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition-colors">Settings</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Categories</h4>
                <ul className="space-y-2 opacity-90">
                  <li><a href="#artisans" className="hover:text-yellow-400 transition-colors">Artisan Management</a></li>
                  <li><a href="#tourism" className="hover:text-yellow-400 transition-colors">Tourist Analytics</a></li>
                  <li><a href="#dashboard" className="hover:text-yellow-400 transition-colors">Revenue Tracking</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition-colors">Verification</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 opacity-90">
                  <li>📧 govt@jharkhand-tourism.gov.in</li>
                  <li>📱 +91 651-2234567</li>
                  <li>📍 Secretariat, Ranchi, Jharkhand</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/20 pt-8 text-center opacity-80">
              <p>&copy; 2024 Government of Jharkhand - Tourism Department. All rights reserved.</p>
            </div>
          </div>
        </footer>

        <div className="fixed bottom-6 right-6 z-50">
          {!aiPanelOpen ? (
            <div className="relative flex items-center group">
              <div key={currentMessageIndex} className="ai-chat-bubble mr-4">
                {aiMessages[currentMessageIndex]}
              </div>
              <button
                className="bg-yellow-600 p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                onClick={() => setAiPanelOpen(true)}
              >
                <Image
                  src={aiGovtAssistant}
                  alt="AI Assistant"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              </button>
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-md rounded-lg shadow-2xl w-80 p-4 border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-gray-800">Dashboard Assistant</h3>
                <Button variant="ghost" size="icon" onClick={() => setAiPanelOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-gray-100 rounded-lg p-4 overflow-auto text-gray-700">
                  <h4 className="font-semibold mb-2">Quick Actions</h4>
                  <div className="space-y-2 text-sm">
                    <p>• Export artisan performance reports</p>
                    <p>• View tourist analytics dashboard</p>
                    <p>• Monitor revenue trends</p>
                    <p>• Manage verification requests</p>
                    <p>• Generate monthly summaries</p>
                  </div>
                </div>
                <div className="flex">
                  <Input placeholder="Ask about dashboard data..." className="flex-1 mr-2" />
                  <Button size="icon" className="bg-yellow-600 hover:bg-yellow-700 text-white">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

      <style jsx>{`
        .ai-chat-bubble {
          background-color: white;
          color: #1f2937; /* A standard black/dark gray for text */
          padding: 8px 16px;
          border-radius: 16px;
          font-size: 14px;
          font-weight: 500;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          position: relative;
          white-space: nowrap;
          animation: fadeInOut 10s ease-in-out forwards;
        }
        .ai-chat-bubble::after {
          content: '';
          position: absolute;
          top: 50%;
          right: -8px;
          margin-top: -8px;
          border-width: 8px;
          border-style: solid;
          border-color: transparent transparent transparent white;
        }
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(10px); }
          20% { opacity: 1; transform: translateY(0); }
          80% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(10px); }
        }
      `}</style>
    </>
  );
};

export default Govt;