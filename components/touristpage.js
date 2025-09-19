'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Import Lucide-React icons
import { Calendar, MapPin, Upload, Search, Camera, Star, Clock, Users, Heart, ChevronRight, X, Bot, Map, ShoppingBag, Compass } from 'lucide-react';

// Import Shadcn UI components
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import Tnavbar from './TNavbar';

// Corrected relative imports for images from the public directory
import festivalHero from '../public/images/festival-hero.jpg';
import monumentImage from '../public/images/monument.jpg';
import artisanImage from '../public/images/artisan.jpg';
import aiAssistantImage from '../public/images/ai-assistant.jpg';
import bgfooter from '../public/images/footer.jpg'

const Touristpage = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [monumentInfo, setMonumentInfo] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [streetLocation, setStreetLocation] = useState('Ranchi, Jharkhand');
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [selectedAiOption, setSelectedAiOption] = useState(null);
  const scrollRevealRef = useRef([]);

  // --- UPDATED AI Chat Bubble Messages ---
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const aiMessages = [
    'Planning a trip? Let me create your personalized itinerary!',
    "Discover Jharkhand's beauty! Visit stunning places like Patratu Valley, Dassam Falls, and Betla National Park.",
    'Take home a unique souvenir! Our artisans craft beautiful Dokra art and vibrant Tussar silk products.',
    "Did you know Netarhat is the 'Queen of Chotanagpur'? Let's add its scenic sunsets to your trip!",
    'Explore majestic waterfalls like Hundru, Jonha, and Hirni. I can help you plan the route!',
  ];
  // --- END UPDATE ---

  // Sample data
  const festivals = [
    {
      title: "Sarhul Festival",
      date: "March 15, 2024",
      location: "Ranchi",
      description: "Traditional spring festival celebrating nature",
      image: festivalHero
    },
    {
      title: "Karma Festival",
      date: "September 22, 2024",
      location: "Dumka",
      description: "Harvest festival with traditional dance",
      image: festivalHero
    },
    {
      title: "Tusu Parab",
      date: "January 14, 2024",
      location: "Dhanbad",
      description: "Winter festival celebrating prosperity",
      image: festivalHero
    }
  ];

  const artisans = [
    {
      name: "Ravi Kumar",
      location: "Khunti",
      product: "Traditional Pottery",
      rating: 4.8,
      image: artisanImage
    },
    {
      name: "Sunita Devi",
      location: "Bokaro",
      product: "Handwoven Textiles",
      rating: 4.9,
      image: artisanImage
    },
    {
      name: "Manoj Singh",
      location: "Hazaribagh",
      product: "Bamboo Crafts",
      rating: 4.7,
      image: artisanImage
    },
    {
      name: "Priya Kumari",
      location: "Giridih",
      product: "Traditional Jewelry",
      rating: 4.8,
      image: artisanImage
    }
  ];

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
  
  // Logic for AI Chat Bubble
  useEffect(() => {
    if (aiPanelOpen) return; // Don't run the timer if the panel is open

    const intervalId = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % aiMessages.length);
    }, 15000); // Change message every 10 seconds

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, [aiPanelOpen, aiMessages.length]);

  // Handle image upload for monument guide
  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result);
        // Simulate processing
        setTimeout(() => {
          setMonumentInfo({
            name: "Jagannath Temple",
            location: "Ranchi, Jharkhand",
            history: "Built in 1691, this temple is a replica of the famous Jagannath Temple in Puri. It's one of the most important religious sites in Jharkhand.",
            architecture: "Traditional Kalinga architecture with intricate carvings and stunning spires.",
            timings: "5:00 AM - 9:00 PM",
            entry: "Free"
          });
          setIsProcessing(false);
        }, 9000);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
    <div className="body bodyborder">
    <Tnavbar/>
      <div className="min-h-screen bg-background">
        {/* Events & Festivals Section */}
        <section id="festivals" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div
            className={`absolute inset-0  opacity-90`}
            style={{
              backgroundImage: `url(${festivalHero.src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundBlendMode: 'overlay'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-heritage/20 to-accent/30" />

          <div className="relative z-10 container mx-auto px-6 pt-13 pb-3 text-center">
            <div className="scroll-reveal">
              <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white drop-shadow-2xl">
                Upcoming <span className="text-heritage">Festivals & Events</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
                Festivals that connect hearts, cultures, and communities.
              </p>
              <Button
                className="btn-festival text-lg px-12 !py-8 float"
                onClick={() => setShowCalendar(!showCalendar)}
              >
                <Calendar className="mr-3 h-6 w-6" />
                View Festival Calendar
              </Button>
            </div>

            {/* Festival Cards */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {festivals.map((festival, index) => (
                <div
                  key={index}
                  className={`festival-card group scroll-reveal ${index % 2 === 0 ? "float" : ''}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
                    <Image
                      src={festival.image}
                      alt={festival.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      width={500}
                      height={300}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{festival.title}</h3>
                  <div className="flex items-center text-foreground mb-2">
                    <Clock className="h-4 w-4 mr-2" />
                    {festival.date}
                  </div>
                  <div className="flex items-center text-foreground  mb-3">
                    <MapPin className="h-4 w-4 mr-2" />
                    {festival.location}
                  </div>
                  <p className="text-foreground">{festival.description}</p>
                </div>
              ))}
            </div>

            {/* Expandable Calendar */}
            {showCalendar && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="glass-card max-w-4xl w-full max-h-[80vh] overflow-auto">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Festival Calendar 2025</h2>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowCalendar(false)}
                    >
                      <X className="h-6 w-6" />
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    {Array.from({ length: 12 }, (_, i) => (
                      <Card key={i} className="p-4">
                        <h3 className="font-semibold mb-2">
                          {new Date(2024, i).toLocaleDateString('en-US', { month: 'long' })}
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Festival Event</span>
                            <span className="text-muted-foreground">Date</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="monuments" className="min-h-screen bg-monument flex items-center py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 scroll-reveal">
              <h2 className="text-5xl font-bold text-white mb-6">Digital Monument Guide</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Upload a photo of any monument and discover its rich history and cultural significance
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-rows-2 gap-12 items-center">
                {/* Upload Section */}
                <div className="scroll-reveal">
                  <div className="glass-card w-full p-8 text-center">
                    <div className="mb-6">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Upload className="h-10 w-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Upload Monument Photo</h3>
                      <p className="text-white/70">Get instant information about any heritage site</p>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="monument-upload"
                    />
                    <label htmlFor="monument-upload">
                      <Button className="btn-glass w-full cursor-pointer">
                        <Camera className="mr-2 h-5 w-5" />
                        Choose Photo
                      </Button>
                    </label>

                    {isProcessing && (
                      <div className="mt-6">
                        <div className="loading-bar">
                          <div className="loading-progress w-3/4 "></div>
                        </div>
                        <p className="text-white/70 mt-2">Analyzing monument...</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Results Section */}
                <div className="scroll-reveal">
                  {uploadedImage && monumentInfo ? (
                    <div className="glass-card overflow-hidden">
                      <div className="relative h-48">
                        <Image
                          src={uploadedImage}
                          alt="Uploaded monument"
                          className="w-full h-full object-cover"
                          width={800}
                          height={400}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold text-white mb-4">{monumentInfo.name}</h3>
                        <div className="space-y-3 text-white/80">
                          <div className="flex items-start">
                            <MapPin className="h-5 w-5 mr-2 mt-0.5 text-heritage" />
                            <span>{monumentInfo.location}</span>
                          </div>
                          <p className="leading-relaxed">{monumentInfo.history}</p>
                          <p className="leading-relaxed">{monumentInfo.architecture}</p>
                          <div className="flex justify-between text-sm">
                            <span><strong>Timings:</strong> {monumentInfo.timings}</span>
                            <span><strong>Entry:</strong> {monumentInfo.entry}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="glass-card p-8 text-center">
                      <Image
                        src={monumentImage}
                        alt="Sample monument"
                        className="w-full h-48 object-cover rounded-xl mb-4"
                        width={800}
                        height={400}
                      />
                      <h3 className="text-xl font-bold text-white mb-2">Sample: Jagannath Temple</h3>
                      <p className="text-white/70">Upload your photo to see detailed information like this</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="explorer" className="min-h-screen bg-street flex items-center py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 scroll-reveal">
              <h2 className="text-5xl font-bold text-white mb-6">Street View Explorer</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Virtually explore the streets and landmarks of Jharkhand before you visit
              </p>
            </div>

            <div className="max-w-4xl mx-auto scroll-reveal">
              <div className="glass-card p-8">
                <div className="flex gap-4 mb-6">
                  <div className="flex-1">
                    <Input
                      type="text"
                      placeholder="Enter location in Jharkhand..."
                      value={streetLocation}
                      onChange={(e) => setStreetLocation(e.target.value)}
                      className="h-12 text-lg bg-"
                    />
                  </div>
                  <Button className="btn-glass h-12 px-8">
                    <Search className="h-5 w-5 mr-2" />
                    Explore
                  </Button>
                </div>

                {/* Mock Street View */}
                <div className="relative h-96 bg-muted rounded-xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Map className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">Street View: {streetLocation}</h3>
                      <p className="text-muted-foreground">Interactive street view would appear here</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  {['Main Market', 'Heritage Quarter', 'Temple Complex'].map((area, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="glass-card p-4 h-auto justify-start"
                      onClick={() => setStreetLocation(`${area}, Ranchi`)}
                    >
                      <div className="text-left">
                        <div className="font-semibold">{area}</div>
                        <div className="text-sm text-muted-foreground">Popular destination</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="artisans" className="min-h-screen bg-artisan flex items-center py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 scroll-reveal">
              <h2 className="text-5xl font-bold text-white mb-6">Local Artisan Showcase</h2>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Meet the talented craftspeople preserving Jharkhand's rich cultural heritage
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {artisans.map((artisan, index) => (
                <div
                  key={index}
                  className={`artisan-card group scroll-reveal ${index % 2 === 0 ? "pulse-glow" : ''}`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={artisan.image}
                      alt={artisan.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      width={500}
                      height={300}
                    />
                    <div className="absolute top-4 right-4 bg-heritage text-white px-2 py-1 rounded-full text-sm font-semibold">
                      <Star className="h-3 w-3 inline mr-1" />
                      {artisan.rating}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground1 mb-2">{artisan.name}</h3>
                    <div className="flex items-center text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      {artisan.location}
                    </div>
                    <p className="text-earthy font-medium mb-4">{artisan.product}</p>
                    <Button variant="outline" className="w-full group btn-glass">
                      View Products
                      <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini Map */}
            <div className="mt-16 scroll-reveal">
              <div className="glass-card">
                <h3 className="text-2xl font-bold text-white mb-4 text-center">Artisan Locations</h3>
                <div className="h-64 bg-muted rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Map className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Interactive map showing artisan locations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            backgroundImage: `url(${bgfooter.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="relative text-white py-16"
        >
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

          <div className="relative container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-heritage">Jharkhand Tourism</h3>
                <p className="leading-relaxed">
                  Discover the cultural richness and natural beauty of India's heartland.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><Link href="#festivals" className="hover:text-heritage transition-colors">Events & Festivals</Link></li>
                  <li><Link href="#monuments" className="hover:text-heritage transition-colors">Monument Guide</Link></li>
                  <li><Link href="#explorer" className="hover:text-heritage transition-colors">Street Explorer</Link></li>
                  <li><Link href="#artisans" className="hover:text-heritage transition-colors">Artisan Showcase</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Services</h4>
                <ul className="space-y-2">
                  <li><Link href="#" className="hover:text-heritage transition-colors">Trip Planning</Link></li>
                  <li><Link href="#" className="hover:text-heritage transition-colors">Local Shopping</Link></li>
                  <li><Link href="#" className="hover:text-heritage transition-colors">Accommodation</Link></li>
                  <li><Link href="#" className="hover:text-heritage transition-colors">Transportation</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact</h4>
                <ul className="space-y-2">
                  <li>📧 tribaltrails32@gmail.com</li>
                  <li>📱 +91 9893445682</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/40 pt-8 text-center">
              <p>&copy; 2025 Jharkhand Tourism SIH Project. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* Floating AI Assistant */}
        <div className="fixed bottom-6 right-6 z-50">
          {!aiPanelOpen ? (
            <div className="relative flex items-center group">
              {/* The Chat Bubble */}
              <div key={currentMessageIndex} className="ai-chat-bubble mr-4">
                {aiMessages[currentMessageIndex]}
              </div>

              {/* The AI Button */}
              <div
                className="ai-button cursor-pointer"
                onClick={() => setAiPanelOpen(true)}
              >
                <Image
                  src={aiAssistantImage}
                  alt="AI Assistant"
                  className="w-10 h-10 rounded-full"
                  width={40}
                  height={40}
                />
              </div>
            </div>
          ) : (
            <div className="ai-panel">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold ">Tourism Assistant</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setAiPanelOpen(false);
                    setSelectedAiOption(null);
                  }}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {!selectedAiOption ? (
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start h-auto btn-glass p-4"
                    onClick={() => setSelectedAiOption('itinerary')}
                  >
                    <Compass className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Itinerary Planner</div>
                      <div className="text-sm text-gray-600">Plan your perfect trip</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-auto p-4 btn-glass"
                    onClick={() => setSelectedAiOption('recommendations')}
                  >
                    <Heart className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Recommendations</div>
                      <div className="text-sm text-gray-600">Places & products to explore</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-auto p-4 btn-glass"
                    onClick={() => setSelectedAiOption('help')}
                  >
                    <Bot className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Website Helper</div>
                      <div className="text-sm text-gray-600">Navigate the site</div>
                    </div>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedAiOption(null)}
                    className="w-full justify-start btn-glass"
                  >
                    ← Back to menu
                  </Button>
                  <div className="h-48 glass-card rounded-lg p-4 overflow-auto">
                    {selectedAiOption === 'itinerary' && (
                      <div>
                        <h4 className="font-semibold mb-2">Itinerary Planner</h4>
                        <p className="text-sm  mb-3">Tell me about your preferences:</p>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>• Budget range?</p>
                          <p>• Number of days?</p>
                          <p>• Interests (culture, nature, food)?</p>
                        </div>
                      </div>
                    )}
                    {selectedAiOption === 'recommendations' && (
                      <div>
                        <h4 className="font-semibold mb-2">Recommendations</h4>
                        <div className="space-y-2 text-sm">
                          <p><strong>Must-visit:</strong> Jagannath Temple, Betla National Park</p>
                          <p><strong>Local food:</strong> Thekua, Pittha, Handia</p>
                          <p><strong>Shopping:</strong> Tussar silk, Dokra crafts</p>
                        </div>
                      </div>
                    )}
                    {selectedAiOption === 'help' && (
                      <div>
                        <h4 className="font-semibold mb-2">Website Guide</h4>
                        <div className="space-y-2 text-sm">
                          <p>• Upload monument photos in Guide section</p>
                          <p>• Check festival calendar for events</p>
                          <p>• Explore street views before visiting</p>
                          <p>• Browse local artisan products</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex">
                    <Input placeholder="Type your message..." className="flex-1 mr-2 text-white" />
                    <Button size="icon">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
    
    {/* --- UPDATED CSS For Message Box Shape --- */}
    <style jsx>{`
      .ai-chat-bubble {
        background-color: white;
        color: #1e293b; /* slate-800 */
        padding: 10px 18px;
        border-radius: 22px; /* Increased for a rounder shape */
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        position: relative;
        max-width: 250px;
        white-space: normal; /* Allow text to wrap */
        line-height: 1.4;
        animation: fadeInOut 10s ease-in-out forwards;
      }
      .ai-chat-bubble::after {
        content: '';
        position: absolute;
        top: 50%;
        right: -9px; /* Adjusted for better connection */
        margin-top: -10px;
        border-width: 10px;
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
    {/* --- END UPDATE --- */}
    </>
  );
};

export default Touristpage;