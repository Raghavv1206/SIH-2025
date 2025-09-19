"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Star,
  MapPin,
  Calendar,
  Clock,
  Users,
  Heart,
  ChevronRight,
  X,
  Search,
  Play,
  Award,
  ShoppingBag,
  Camera,
  ArrowRight,
  Quote,
  Palette,
  Hammer,
  Scissors,
  Gem
} from 'lucide-react';

import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import Anavbar from './ANavbar';

// Import all the generated images
import artisanHero from '../public/images/artisan-hero.jpg';
import potteryCraft from '../public/images/pottery-craft.jpg';
import bambooCraft from '../public/images/bamboo-craft.jpg';
import textileCraft from '../public/images/textile-craft.jpg';
import jewelryCraft from '../public/images/jewelry-craft.jpg';
import artisanProfile1 from '../public/images/artisan-profile-1.jpg';
import artisanProfile2 from '../public/images/artisan-profile-2.jpg';
import culturalHeritage from '../public/images/cultural-heritage.jpg';
import aiAssistantImage from '../public/images/ai-assistant.jpg';

const ArtisanHomepage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const scrollRevealRef = useRef([]);

  // --- 1. START: ADDED FOR AI CHAT BUBBLE ---
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const aiMessages = [
    'How can I help you today?',
    'Looking for a specific craft?',
    'Let me help you find a featured artisan.',
    'Want to join our artisan community?',
  ];
  // --- END: ADDED FOR AI CHAT BUBBLE ---

  // Featured Artisans Data
  const featuredArtisans = [
    { id: 1, name: "Priya Kumari", craft: "Traditional Pottery", location: "Khunti, Jharkhand", rating: 4.9, image: artisanProfile1, products: 45, verified: true, speciality: "Terracotta Art" },
    { id: 2, name: "Ravi Singh", craft: "Bamboo Weaving", location: "Bokaro, Jharkhand", rating: 4.8, image: artisanProfile2, products: 32, verified: true, speciality: "Traditional Baskets" },
    { id: 3, name: "Sunita Devi", craft: "Tussar Silk Textiles", location: "Hazaribagh, Jharkhand", rating: 4.9, image: artisanProfile1, products: 28, verified: true, speciality: "Handloom Sarees" },
    { id: 4, name: "Manoj Kumar", craft: "Silver Jewelry", location: "Giridih, Jharkhand", rating: 4.7, image: artisanProfile2, products: 56, verified: true, speciality: "Tribal Ornaments" }
  ];

  // Craft Categories Data
  const craftCategories = [
    { name: "Pottery", icon: <div className="w-8 h-8 ar-bg-clay rounded-full flex items-center justify-center"><Hammer className="w-4 h-4 text-white" /></div>, image: potteryCraft, artisans: 23, description: "Traditional terracotta and clay crafts" },
    { name: "Bamboo Crafts", icon: <div className="w-8 h-8 ar-bg-bamboo rounded-full flex items-center justify-center"><Scissors className="w-4 h-4 text-white" /></div>, image: bambooCraft, artisans: 18, description: "Eco-friendly bamboo products" },
    { name: "Textiles", icon: <div className="w-8 h-8 ar-bg-terracotta rounded-full flex items-center justify-center"><Palette className="w-4 h-4 text-white" /></div>, image: textileCraft, artisans: 31, description: "Tussar silk and handloom fabrics" },
    { name: "Jewelry", icon: <div className="w-8 h-8 ar-bg-heritage-gold rounded-full flex items-center justify-center"><Gem className="w-4 h-4 text-white" /></div>, image: jewelryCraft, artisans: 15, description: "Traditional silver and bead ornaments" }
  ];

  // Cultural Stories Data
  const culturalStories = [
    { title: "The Art of Sohrai Painting", artisan: "Meera Devi", story: "For generations, the women of Jharkhand have adorned their homes with vibrant Sohrai paintings...", image: culturalHeritage, readTime: "5 min read" },
    { title: "Master Potter's Legacy", artisan: "Ram Kumar", story: "From father to son, the ancient pottery techniques have been passed down for over 200 years...", image: potteryCraft, readTime: "4 min read" },
    { title: "Weaving Dreams in Bamboo", artisan: "Lakshmi Kumari", story: "Each bamboo strand tells a story of sustainability and traditional craftsmanship...", image: bambooCraft, readTime: "6 min read" }
  ];

  // Testimonials Data
  const testimonials = [
    { name: "Sarah Johnson", role: "Art Collector", message: "The quality and authenticity of Jharkhand crafts is absolutely remarkable. Each piece tells a story.", rating: 5, location: "Mumbai" },
    { name: "Rajesh Gupta", role: "Interior Designer", message: "I source all my traditional decor from these talented artisans. The craftsmanship is world-class.", rating: 5, location: "Delhi" },
    { name: "Emma Wilson", role: "Tourist", message: "Visiting the artisan workshops was the highlight of my Jharkhand trip. Incredible skills!", rating: 5, location: "London" }
  ];

  // Upcoming Events
  const upcomingEvents = [
    { title: "Craft Mela 2024", date: "March 15-17, 2024", location: "Ranchi Exhibition Ground", type: "Fair" },
    { title: "Pottery Workshop", date: "March 22, 2024", location: "Khunti Cultural Center", type: "Workshop" },
    { title: "Bamboo Craft Exhibition", date: "April 5-7, 2024", location: "Bokaro Art Gallery", type: "Exhibition" }
  ];

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ar-revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".ar-scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Auto-rotate cultural stories
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStoryIndex((prev) => (prev + 1) % culturalStories.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [culturalStories.length]);

  // --- 2. START: ADDED FOR AI CHAT BUBBLE ---
  useEffect(() => {
    if (aiPanelOpen) return;

    const intervalId = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % aiMessages.length);
    }, 15000);

    return () => clearInterval(intervalId);
  }, [aiPanelOpen, aiMessages.length]);
  // --- END: ADDED FOR AI CHAT BUBBLE ---
  
  return (
    <>
      <div className="ar-bg-background">
        <Anavbar/>
        <div className="min-h-screen bg-background">
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div
              className="absolute inset-0 opacity-90"
              style={{
                backgroundImage: `url(${artisanHero.src})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="absolute inset-0 ar-artisan-hero opacity-70" />
            <div className="relative z-10 container mx-auto px-6 pt-5 text-center">
              <div className="ar-scroll-reveal max-w-4xl mx-auto">
                <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white drop-shadow-2xl">
                  Celebrating <span className="ar-text-heritage-gold">Jharkhand's Artisans</span>
                </h1>
                <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
                  Discover, support, and connect with the talented craftspeople preserving centuries-old traditions
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <Button className="ar-btn-artisan text-lg px-12 py-6 ar-float-animation">
                    <ShoppingBag className="mr-3 h-6 w-6" />
                    Explore Products
                  </Button>
                  <Button 
                    variant="outline" 
                    className="ar-btn-heritage text-lg px-12 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                    onClick={() => setShowVerificationModal(true)}
                  >
                    <Award className="mr-3 h-6 w-6" />
                    Join as an Artisan
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Artisans Section */}
          <section className="py-20 bg-[#f5eeea]">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16 ar-scroll-reveal">
                <h2 className="text-5xl font-bold text-black mb-6">Featured Artisans</h2>
                <p className="text-xl text-black max-w-2xl mx-auto">
                  Meet the master craftspeople who breathe life into traditional art forms
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredArtisans.map((artisan, index) => (
                  <div
                    key={artisan.id}
                    className={`ar-artisan-profile ar-scroll-reveal ar-craft-hover ${index % 2 === 0 ? "ar-float-animation" : "ar-pulse-glow"}`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="relative h-64 overflow-hidden group">
                      <Image
                        src={artisan.image}
                        alt={artisan.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 ar-bg-heritage-gold text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        {artisan.rating}
                      </div>
                      {artisan.verified && (
                        <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
                          <Award className="h-3 w-3 inline mr-1" />
                          Verified
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-black mb-2">{artisan.name}</h3>
                      <p className="ar-text-heritage-gold font-semibold mb-2">{artisan.speciality}</p>
                      <div className="flex items-center text-black/70 mb-2">
                        <MapPin className="h-4 w-4 mr-2" />
                        {artisan.location}
                      </div>
                      <div className="flex items-center text-black/70 mb-4">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        {artisan.products} Products
                      </div>
                      <Button className="ar-btn-craft w-full group">
                        View Profile
                        <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Craft Categories Showcase */}
          <section className="py-20 bg-[#f3e8e1]">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16 ar-scroll-reveal">
                <h2 className="text-5xl font-bold text-black mb-6">Craft Categories</h2>
                <p className="text-xl text-black max-w-2xl mx-auto">
                  Explore the diverse traditional crafts that define Jharkhand's cultural heritage
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {craftCategories.map((category, index) => (
                  <div
                    key={category.name}
                    className={`ar-craft-card ar-scroll-reveal cursor-pointer ${index % 2 === 0 ? "ar-float-animation" : ""}`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                    onClick={() => setSelectedCategory(category.name.toLowerCase())}
                  >
                    <div className="relative h-48 overflow-hidden rounded-t-xl">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        {category.icon}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-black mb-2">{category.name}</h3>
                      <p className="text-black/70 mb-3">{category.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center ar-text-heritage-gold">
                          <Users className="h-4 w-4 mr-2" />
                          {category.artisans} Artisans
                        </div>
                        <ArrowRight className="h-5 w-5 text-black/50" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Cultural Spotlight */}
          <section className="py-20" style={{ backgroundColor: '#f0e5d7' }}>
            <div className="container mx-auto px-6">
              <div className="text-center mb-16 ar-scroll-reveal">
                <h2 className="text-5xl font-bold text-black mb-6">Cultural Spotlight</h2>
                <p className="text-xl text-black max-w-2xl mx-auto">
                  Stories of tradition, passion, and artistry from our featured craftspeople
                </p>
              </div>
              <div className="max-w-4xl mx-auto ar-scroll-reveal">
                <div className="ar-cultural-spotlight relative overflow-hidden">
                  <div className="relative h-96">
                    <Image
                      src={culturalStories[currentStoryIndex].image}
                      alt={culturalStories[currentStoryIndex].title}
                      fill
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 text-white">
                      <div className="flex items-center mb-4">
                        <Clock className="h-4 w-4 mr-2" />
                        {culturalStories[currentStoryIndex].readTime}
                      </div>
                      <h3 className="text-3xl font-bold mb-2">{culturalStories[currentStoryIndex].title}</h3>
                      <p className="text-lg mb-4 opacity-90">By {culturalStories[currentStoryIndex].artisan}</p>
                      <p className="text-white/80 mb-6 leading-relaxed">
                        {culturalStories[currentStoryIndex].story}
                      </p>
                      <Button className="ar-btn-heritage">
                        <Play className="h-4 w-4 mr-2" />
                        Read Full Story
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center mt-6 space-x-2">
                {culturalStories.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentStoryIndex ? 'ar-bg-heritage-gold scale-125' : 'bg-gray-400'
                    }`}
                    onClick={() => setCurrentStoryIndex(index)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Artisan of the Month */}
          <section className="py-20 bg-[#f4ebe8]">
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="ar-scroll-reveal">
                    <div className="mb-6">
                      <span className="ar-bg-heritage-gold text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Artisan of the Month
                      </span>
                    </div>
                    <h2 className="text-4xl font-bold text-black mb-6">
                      Priya Kumari
                    </h2>
                    <p className="text-xl ar-text-heritage-gold mb-4">Master Potter | Khunti, Jharkhand</p>
                    <p className="text-black mb-6 leading-relaxed">
                      With over 20 years of experience, Priya has mastered the ancient art of terracotta pottery. 
                      Her work combines traditional techniques with contemporary designs, creating pieces that 
                      are both functional and beautiful. She has trained over 50 women in her village, 
                      empowering them with sustainable livelihood skills.
                    </p>
                    <div className="flex items-center space-x-6 mb-8">
                      <div className="text-center">
                        <div className="text-2xl font-bold ar-text-heritage-gold">20+</div>
                        <div className="text-sm text-black/70">Years Experience</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold ar-text-heritage-gold">150+</div>
                        <div className="text-sm text-black/70">Products Sold</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold ar-text-heritage-gold">4.9</div>
                        <div className="text-sm text-black/70">Customer Rating</div>
                      </div>
                    </div>
                    <div className="flex space-x-4">
                      <Button className="ar-btn-artisan">
                        View Profile
                      </Button>
                      <Button variant="outline" className="ar-btn-craft">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Shop Products
                      </Button>
                    </div>
                  </div>
                  <div className="ar-scroll-reveal">
                    <div className="ar-artisan-profile overflow-hidden relative h-96">
                      <Image
                        src={artisanProfile1}
                        alt="Priya Kumari"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20 bg-[#f3eee9]">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16 ar-scroll-reveal">
                <h2 className="text-5xl font-bold text-black mb-6">What People Say</h2>
                <p className="text-xl text-black max-w-2xl mx-auto">
                  Hear from our satisfied customers and art enthusiasts
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`ar-testimonial-card ar-scroll-reveal ${index % 2 === 0 ? "ar-float-animation" : ""}`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="mb-4">
                      <Quote className="h-8 w-8 ar-text-heritage-gold mb-4" />
                      <p className="text-black leading-relaxed mb-4">
                        "{testimonial.message}"
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-black">{testimonial.name}</h4>
                        <p className="text-sm text-black/70">{testimonial.role}</p>
                        <p className="text-xs text-black/60">{testimonial.location}</p>
                      </div>
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 ar-text-heritage-gold fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Events & Exhibitions */}
          <section className="py-20 bg-[#f5ecde]">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16 ar-scroll-reveal">
                <h2 className="text-5xl font-bold text-black mb-6">Upcoming Events</h2>
                <p className="text-xl text-black max-w-2xl mx-auto">
                  Join us at craft fairs, workshops, and exhibitions celebrating traditional arts
                </p>
              </div>
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-6">
                  {upcomingEvents.map((event, index) => (
                    <div
                      key={index}
                      className={`ar-craft-card ar-scroll-reveal ${index % 2 === 0 ? "ar-pulse-glow" : ""}`}
                      style={{ animationDelay: `${index * 0.15}s` }}
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            event.type === 'Fair' ? 'ar-bg-heritage-gold text-white' :
                            event.type === 'Workshop' ? 'ar-bg-clay text-white' :
                            'ar-bg-terracotta text-white'
                          }`}>
                            {event.type}
                          </span>
                          <Calendar className="h-5 w-5 text-black/50" />
                        </div>
                        <h3 className="text-lg font-bold text-black mb-2">{event.title}</h3>
                        <div className="flex items-center text-black/70 mb-2">
                          <Clock className="h-4 w-4 mr-2" />
                          {event.date}
                        </div>
                        <div className="flex items-center text-black/70 mb-4">
                          <MapPin className="h-4 w-4 mr-2" />
                          {event.location}
                        </div>
                        <Button variant="outline" className="w-full ar-btn-craft">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-20 bg-gradient-to-br from-[hsl(30,30%,30%)] to-[hsl(45,70%,50%)]">
            <div className="container mx-auto px-6 text-center">
              <div className="max-w-4xl mx-auto ar-scroll-reveal">
                <h2 className="text-5xl font-bold text-white mb-6">
                  Join Our Artisan Community
                </h2>
                <p className="text-xl text-white/90 mb-12 leading-relaxed">
                  Are you a skilled craftsperson? Get verified and showcase your products to art lovers worldwide. 
                  Build your brand, connect with customers, and preserve traditional arts for future generations.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Button 
                    className="bg-white text-black hover:bg-white/90 text-lg px-12 py-6"
                    onClick={() => setShowVerificationModal(true)}
                  >
                    <Award className="mr-3 h-6 w-6" />
                    Get Verified Now
                  </Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-12 py-6">
                    <Camera className="mr-3 h-6 w-6" />
                    Upload Your Work
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-[hsl(25,35%,20%)] text-white py-16">
            <div className="container mx-auto px-6">
              <div className="grid md:grid-cols-4 gap-8 mb-12">
                <div>
                  <h3 className="text-2xl font-bold mb-4 ar-text-heritage-gold">Jharkhand Artisans</h3>
                  <p className="leading-relaxed opacity-90">
                    Connecting traditional craftspeople with art enthusiasts worldwide, preserving cultural heritage.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                  <ul className="space-y-2 opacity-90">
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Artisan Showcase</Link></li>
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Product Listings</Link></li>
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Profile</Link></li>
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Verification</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4">Categories</h4>
                  <ul className="space-y-2 opacity-90">
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Pottery</Link></li>
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Bamboo Crafts</Link></li>
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Textiles</Link></li>
                    <li><Link href="#" className="hover:ar-text-heritage-gold transition-colors">Jewelry</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4">Contact</h4>
                  <ul className="space-y-2 opacity-90">
                    <li>📧 artisans@jharkhand.gov.in</li>
                    <li>📱 +91 9876543210</li>
                    <li>📍 Ranchi, Jharkhand, India</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-white/20 pt-8 text-center opacity-80">
                <p>&copy; 2024 Jharkhand Artisan Platform. Preserving traditions, empowering artists.</p>
              </div>
            </div>
          </footer>

          {/* --- 3. START: UPDATED Floating AI Assistant --- */}
          <div className="fixed bottom-6 right-6 z-50">
            {!aiPanelOpen ? (
              <div className="relative flex items-center group">
                <div key={currentMessageIndex} className="ai-chat-bubble mr-4">
                  {aiMessages[currentMessageIndex]}
                </div>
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
                  <h3 className="text-lg font-bold">Website Assistant</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setAiPanelOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="h-48 glass-card rounded-lg p-4 overflow-auto">
                    <h4 className="font-semibold mb-2">Website Guide</h4>
                    <div className="space-y-2 text-sm">
                      <p>• Upload monument photos in Guide section</p>
                      <p>• Check festival calendar for events</p>
                      <p>• Explore street views before visiting</p>
                      <p>• Browse local artisan products</p>
                    </div>
                  </div>
                  <div className="flex">
                    <Input placeholder="Type your message..." className="flex-1 mr-2 text-black bg-white" />
                    <Button size="icon" className="bg-amber-500 p-2 rounded-sm">
                      <ChevronRight className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* --- END: UPDATED Floating AI Assistant --- */}
          
          {/* Verification Modal */}
          {showVerificationModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-background rounded-2xl max-w-md w-full p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-white">Artisan Verification</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowVerificationModal(false)}
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                <div className="space-y-4">
                  <p className="text-white">
                    Join our verified artisan community and showcase your crafts to a global audience.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Award className="h-5 w-5 ar-text-heritage-gold mr-3" />
                      <span>Verified artisan badge</span>
                    </div>
                    <div className="flex items-center">
                      <ShoppingBag className="h-5 w-5 ar-text-heritage-gold mr-3" />
                      <span>Sell directly to customers</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 ar-text-heritage-gold mr-3" />
                      <span>Connect with art lovers</span>
                    </div>
                  </div>
                  <Button className="ar-btn-artisan w-full mt-6">
                    Start Verification Process
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --- 3. START: ADDED CSS STYLING --- */}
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
      {/* --- END: ADDED CSS STYLING --- */}
    </>
  );
};

export default ArtisanHomepage;