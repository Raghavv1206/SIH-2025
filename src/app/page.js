'use client'; // This directive makes it a Client Component

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image'; // Import Next.js Image component
import Link from 'next/link'; // Import Next.js Link component

// Import your Shadcn UI components as they are
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import Navbar from '../../components/Navbar';

// Import Lucide-React icons
import { 
  MapPin, 
  Calendar, 
  Camera, 
  Mountain, 
  TreePine, 
  Waves, 
  Users, 
  Clock,
  Star,
  ChevronRight,
  Play,
  Heart,
  Share2,
  Bot
} from 'lucide-react';

// Corrected relative imports for images
import jharkhandHero from '../../public/images/jharkhand-hero.jpg';
import dassamFalls from '../../public/images/dassam-falls.jpg';
import betlaPark from '../../public/images/betla-national-park.jpg';
import ranchiCity from '../../public/images/ranchi-city.jpg';
import tribalCulture from '../../public/images/tribal-culture.jpg';
import baidyanathTemple from '../../public/images/baidyanath-temple.jpg';
import jharkhandFort from '../../public/images/jharkhand-fort.jpg';

const JharkhandTourism = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const observerRef = useRef(null);

  // Hero carousel images
  const heroImages = [
    jharkhandHero,
    dassamFalls,
    betlaPark,
    ranchiCity,
    baidyanathTemple,
    tribalCulture
  ];

  // Hero image carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection observer for scroll animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
            if (observerRef.current) {
                observerRef.current.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  // Register elements for animation
  const registerElement = (element) => {
    if (element && observerRef.current) {
      observerRef.current.observe(element);
    }
  };

  const destinations = [
    {
      name: "Dassam Falls",
      image: dassamFalls,
      description: "A spectacular 44-meter waterfall surrounded by lush forests",
      category: "Waterfalls",
      rating: 4.8,
      visitors: "50k+"
    },
    {
      name: "Betla National Park", 
      image: betlaPark,
      description: "Home to tigers, elephants and diverse wildlife",
      category: "Wildlife",
      rating: 4.6,
      visitors: "30k+"
    },
    {
      name: "Baidyanath Temple",
      image: baidyanathTemple, 
      description: "Ancient sacred temple with stunning architecture",
      category: "Heritage",
      rating: 4.9,
      visitors: "200k+"
    },
    {
      name: "Tribal Villages",
      image: tribalCulture,
      description: "Experience authentic tribal culture and traditions",
      category: "Culture", 
      rating: 4.7,
      visitors: "15k+"
    }
  ];

  const cities = [
    {
      name: "Ranchi",
      image: ranchiCity,
      description: "Capital city blending modernity with nature",
      attractions: ["Rock Garden", "Tagore Hill", "Ranchi Lake"],
      population: "1.2M"
    },
    {
      name: "Jamshedpur", 
      image: betlaPark,
      description: "Steel city with beautiful parks and gardens",
      attractions: ["Jubilee Park", "Tata Steel Zoo", "Dimna Lake"],
      population: "650k"
    },
    {
      name: "Deoghar",
      image: baidyanathTemple,
      description: "Spiritual hub with ancient temples",
      attractions: ["Baidyanath Temple", "Naulakha Mandir", "Tapovan"],
      population: "204k"
    }
  ];

  const interestingPlaces = [
    { name: "Hundru Falls", category: "Waterfall", distance: "45 km from Ranchi" },
    { name: "Palamau Tiger Reserve", category: "Wildlife", distance: "160 km from Ranchi" },
    { name: "Netarhat", category: "Hill Station", distance: "154 km from Ranchi" },
    { name: "Parasnath Hill", category: "Pilgrimage", distance: "165 km from Ranchi" },
    { name: "Sun Temple Bundu", category: "Heritage", distance: "65 km from Ranchi" },
    { name: "Jagannath Temple", category: "Heritage", distance: "12 km from Ranchi" }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar/>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Sliding Background Images */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image.src})`, // Use .src for Next.js Image objects
              transform: `translateY(${scrollY * 0.3}px)`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-transparent" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <div className="parallax-element">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
              Jharkhand
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
              Where nature meets culture in perfect harmony. Explore pristine forests, 
              ancient temples, and vibrant tribal heritage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href={"/login"}><Button size="lg" className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm">
                <Play className="mr-2 h-5 w-5" />
                Start Your Journey
              </Button></Link>
              <Button size="lg" className="bg-transparent hover:bg-white/10 text-white border border-white/50">
                <Camera className="mr-2 h-5 w-5" />
                Virtual Tour
              </Button>
            </div>
          </div>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex space-x-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-white animate-bounce z-10 flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <ChevronRight className="h-6 w-6 rotate-90" />
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div 
            id="destinations"
            ref={registerElement}
            className={`text-center mb-16 ${isVisible['destinations'] ? 'fade-in-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Popular Destinations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From thundering waterfalls to ancient temples, explore the most 
              captivating destinations that make Jharkhand unforgettable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((destination, index) => (
              <Card 
                key={destination.name}
                id={`dest-${index}`}
                ref={registerElement}
                className={`group cursor-pointer overflow-hidden shadow-card hover:shadow-nature transition-smooth border-border/50 ${
                  isVisible[`dest-${index}`] ? 'scale-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <Image 
                    src={destination.image} 
                    alt={destination.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-smooth"
                    width={500}
                    height={300}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-secondary text-secondary-foreground">
                      {destination.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-background/80 hover:bg-background">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-background/80 hover:bg-background">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">{destination.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-secondary text-secondary" />
                      <span className="text-sm font-semibold">{destination.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{destination.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{destination.visitors} visitors</span>
                    <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-smooth" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Cities */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div 
            id="cities"
            ref={registerElement}
            className={`text-center mb-16 ${isVisible['cities'] ? 'fade-in-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Top Cities
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore vibrant cities that perfectly blend industrial heritage 
              with natural beauty and cultural richness.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {cities.map((city, index) => (
              <Card 
                key={city.name}
                id={`city-${index}`}
                ref={registerElement}
                className={`group overflow-hidden shadow-card hover:shadow-glow transition-smooth ${
                  isVisible[`city-${index}`] ? 'slide-in-right' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative">
                  <Image 
                    src={city.image} 
                    alt={city.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-smooth"
                    width={800}
                    height={500}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-foreground mb-1">{city.name}</h3>
                    <div className="flex items-center text-muted-foreground">
                      <Users className="h-4 w-4 mr-1" />
                      <span className="text-sm">{city.population}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-muted-foreground mb-4">{city.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Top Attractions:</h4>
                    {city.attractions.map((attraction, idx) => (
                      <div key={idx} className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3 mr-2 text-primary" />
                        {attraction}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interesting Places */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div 
            id="places"
            ref={registerElement}
            className={`text-center mb-16 ${isVisible['places'] ? 'fade-in-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Interesting Places
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover lesser-known gems and off-the-beaten-path destinations 
              that showcase Jharkhand's diverse landscape and rich heritage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interestingPlaces.map((place, index) => (
              <Card 
                key={place.name}
                id={`place-${index}`}
                ref={registerElement}
                className={`group bg-card hover:bg-card/80 transition-smooth cursor-pointer shadow-sm hover:shadow-md ${
                  isVisible[`place-${index}`] ? 'scale-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-smooth">
                      {place.name}
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      {place.category}
                    </Badge>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{place.distance}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary Planning Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div 
            id="itinerary"
            ref={registerElement}
            className={`max-w-4xl mx-auto text-center ${isVisible['itinerary'] ? 'fade-in-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Plan Your Perfect Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get personalized itineraries based on your interests, budget, and time. 
              Tell us your preferences and we'll craft the perfect Jharkhand experience.
            </p>

            <Card className="p-8 shadow-card bg-card">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-primary/10 p-4 rounded-full">
                  <Bot className="h-8 w-8 text-primary" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6">AI Itinerary Planner</h3>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="bg-secondary/10 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Calendar className="h-6 w-6 text-secondary" />
                  </div>
                  <h4 className="font-semibold mb-2">Smart Scheduling</h4>
                  <p className="text-sm text-muted-foreground">Optimal timing for each destination</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-accent/10 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Mountain className="h-6 w-6 text-accent" />
                  </div>
                  <h4 className="font-semibold mb-2">Interest Matching</h4>
                  <p className="text-sm text-muted-foreground">Tailored to your preferences</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-primary/10 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Budget Optimization</h4>
                  <p className="text-sm text-muted-foreground">Maximum value for your money</p>
                </div>
              </div>

              {/* Itinerary Form - Ready for AI Integration */}
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Travel Duration</label>
                    <select className="w-full p-3 border border-border rounded-lg bg-background">
                      <option>1-2 Days</option>
                      <option>3-5 Days</option>
                      <option>1 Week</option>
                      <option>2+ Weeks</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Budget Range</label>
                    <select className="w-full p-3 border border-border rounded-lg bg-background">
                      <option>₹5,000 - ₹15,000</option>
                      <option>₹15,000 - ₹30,000</option>
                      <option>₹30,000 - ₹50,000</option>
                      <option>₹50,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Interests (Select all that apply)</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {['Wildlife', 'Waterfalls', 'Temples', 'Tribal Culture', 'Adventure', 'Photography', 'Trekking', 'History'].map((interest) => (
                      <label key={interest} className="flex items-center space-x-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Special Requirements</label>
                  <textarea 
                    className="w-full p-3 border border-border rounded-lg bg-background" 
                    rows={3}
                    placeholder="Tell us about any special needs, accessibility requirements, or specific preferences..."
                  />
                </div>

                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full md:w-auto">
                  <Bot className="mr-2 h-5 w-5" />
                  Generate My Itinerary
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer 
        className="relative py-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${jharkhandFort.src})` }} // Use .src
      >
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-white">
            {/* About Jharkhand */}
            <div>
              <h3 className="text-xl font-bold mb-4">Discover Jharkhand</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Experience the untouched beauty of Jharkhand - from pristine waterfalls 
                to ancient temples, wildlife sanctuaries to tribal heritage.
              </p>
              <div className="flex space-x-3 mt-4">
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white hover:bg-white/20">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white hover:bg-white/20">
                  <Camera className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white hover:bg-white/20">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#destinations" className="text-white/80 hover:text-white transition-colors">Popular Destinations</Link></li>
                <li><Link href="#cities" className="text-white/80 hover:text-white transition-colors">Top Cities</Link></li>
                <li><Link href="#places" className="text-white/80 hover:text-white transition-colors">Interesting Places</Link></li>
                <li><Link href="#itinerary" className="text-white/80 hover:text-white transition-colors">Plan Itinerary</Link></li>
              </ul>
            </div>

            {/* Top Destinations */}
            <div>
              <h3 className="text-xl font-bold mb-4">Must Visit</h3>
              <ul className="space-y-2 text-sm">
                <li className="text-white/80">Dassam Falls</li>
                <li className="text-white/80">Betla National Park</li>
                <li className="text-white/80">Baidyanath Temple</li>
                <li className="text-white/80">Ranchi Hill Station</li>
                <li className="text-white/80">Tribal Villages</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-4">Plan Your Visit</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 mt-1 text-secondary" />
                  <span className="text-white/80">Jharkhand Tourism Board<br /></span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-secondary" />
                  <span className="text-white/80">Best Time: Oct - Mar</span>
                </div>
                <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground mt-4">
                  <TreePine className="mr-2 h-4 w-4" />
                  Download Guide
                </Button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/50 mt-12 pt-6 text-center">
            <p className="text-white text-sm">
              &copy; 2025 Jharkhand Tourism SIH Project. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JharkhandTourism;