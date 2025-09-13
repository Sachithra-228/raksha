"use client";

import { useState } from "react";
import mongoose from "mongoose";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SearchTabs } from "@/components/ui/SearchTabs";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { PhotographerCard } from "@/components/cards/PhotographerCard";
import { TourCard } from "@/components/cards/TourCard";
import { Star, Shield, Clock, Users } from "lucide-react";

// Mock data - will be replaced with real data from API
const featuredVehicles = [
  {
    _id: "1",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    make: "Toyota",
    vehicleModel: "Land Cruiser",
    year: 2023,
    category: "Super Luxury SUVs" as const,
    seats: 7,
    luggage: 4,
    transmission: "Automatic" as const,
    images: ["/images/vehicles/car1.jpg", "/images/vehicles/car1front.jpg", "/images/vehicles/jeep1.jpg"],
    basePricePerDay: 45000,
    pricePerKm: 150,
    pricePerHour: 2500,
    includedKm: 200,
    excessKmRate: 200,
    features: ["AC", "WiFi", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    make: "Mercedes",
    vehicleModel: "E-Class",
    year: 2023,
    category: "Luxury SUVs" as const,
    seats: 5,
    luggage: 3,
    transmission: "Automatic" as const,
    images: ["/images/vehicles/car3front.jpg", "/images/vehicles/car3back.jpg", "/images/vehicles/car4.jpg"],
    basePricePerDay: 35000,
    pricePerKm: 120,
    pricePerHour: 2000,
    includedKm: 200,
    excessKmRate: 180,
    features: ["AC", "WiFi", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    make: "Toyota",
    vehicleModel: "Hilux",
    year: 2023,
    category: "Luxury SUVs" as const,
    seats: 5,
    luggage: 2,
    transmission: "Manual" as const,
    images: ["/images/vehicles/jeep1front.jpg", "/images/vehicles/jeep2front.jpg", "/images/vehicles/jeep4front.jpg"],
    basePricePerDay: 28000,
    pricePerKm: 100,
    pricePerHour: 1800,
    includedKm: 200,
    excessKmRate: 150,
    features: ["AC", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    make: "Toyota",
    vehicleModel: "Hiace",
    year: 2023,
    category: "Luxury Vans" as const,
    seats: 12,
    luggage: 6,
    transmission: "Manual" as const,
    images: ["/images/vehicles/van1front.jpg", "/images/vehicles/van1side.jpg", "/images/vehicles/van2.jpg"],
    basePricePerDay: 32000,
    pricePerKm: 120,
    pricePerHour: 2000,
    includedKm: 200,
    excessKmRate: 160,
    features: ["AC", "WiFi", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    make: "Nissan",
    vehicleModel: "Patrol",
    year: 2023,
    category: "Super Luxury SUVs" as const,
    seats: 7,
    luggage: 4,
    transmission: "Automatic" as const,
    images: ["/images/vehicles/jeep4back.jpg", "/images/vehicles/van3.jpg", "/images/vehicles/van4front.jpg"],
    basePricePerDay: 42000,
    pricePerKm: 140,
    pricePerHour: 2200,
    includedKm: 200,
    excessKmRate: 190,
    features: ["AC", "WiFi", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "6",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    make: "Toyota",
    vehicleModel: "Coaster",
    year: 2023,
    category: "Luxury Vans" as const,
    seats: 16,
    luggage: 8,
    transmission: "Manual" as const,
    images: ["/images/vehicles/van4front.jpg", "/images/vehicles/car1.jpg", "/images/vehicles/jeep1.jpg"],
    basePricePerDay: 38000,
    pricePerKm: 130,
    pricePerHour: 2100,
    includedKm: 200,
    excessKmRate: 170,
    features: ["AC", "WiFi", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const featuredActivities = [
  {
    _id: "1",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    title: "Ella Rock Hiking Adventure",
    category: "Hiking",
    difficulty: "Moderate" as const,
    durationHours: 6,
    maxGroup: 12,
    basePrice: 8000,
    addOns: [],
    inclusions: ["Guide", "Water", "Snacks", "Transport"],
    exclusions: ["Lunch", "Personal items"],
    safetyNotes: ["Wear comfortable shoes", "Bring sunscreen"],
    images: ["/images/activities/activity1.jpg", "/images/activities/activity2.jpg", "/images/activities/activity3.jpg"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    title: "White Water Rafting",
    category: "Water Sports",
    difficulty: "Hard" as const,
    durationHours: 4,
    maxGroup: 8,
    basePrice: 12000,
    addOns: [],
    inclusions: ["Equipment", "Guide", "Safety gear", "Transport"],
    exclusions: ["Lunch", "Personal items"],
    safetyNotes: ["Swimming ability required", "Follow guide instructions"],
    images: ["/images/activities/activity2.jpg", "/images/activities/activity4.jpg", "/images/activities/activity5.jpg"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    title: "Sigiriya Rock Climbing",
    category: "Adventure",
    difficulty: "Hard" as const,
    durationHours: 8,
    maxGroup: 10,
    basePrice: 15000,
    addOns: [],
    inclusions: ["Guide", "Equipment", "Safety gear", "Transport", "Lunch"],
    exclusions: ["Personal items", "Camera"],
    safetyNotes: ["Physical fitness required", "Follow safety instructions"],
    images: ["/images/activities/activity3.jpg", "/images/activities/activity6.jpg", "/images/activities/activity7.jpg"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    title: "Whale Watching Tour",
    category: "Wildlife",
    difficulty: "Easy" as const,
    durationHours: 6,
    maxGroup: 20,
    basePrice: 10000,
    addOns: [],
    inclusions: ["Boat", "Guide", "Binoculars", "Refreshments"],
    exclusions: ["Lunch", "Personal items"],
    safetyNotes: ["Life jacket provided", "Weather dependent"],
    images: ["/images/activities/activity4.jpg", "/images/activities/activity8.jpg", "/images/activities/activity1.jpg"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    title: "Tea Plantation Tour",
    category: "Cultural",
    difficulty: "Easy" as const,
    durationHours: 4,
    maxGroup: 15,
    basePrice: 6000,
    addOns: [],
    inclusions: ["Guide", "Tea tasting", "Transport"],
    exclusions: ["Lunch", "Personal items"],
    safetyNotes: ["Comfortable walking shoes", "Weather appropriate clothing"],
    images: ["/images/activities/activity5.jpg", "/images/activities/activity2.jpg", "/images/activities/activity3.jpg"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "6",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    title: "Elephant Orphanage Visit",
    category: "Wildlife",
    difficulty: "Easy" as const,
    durationHours: 3,
    maxGroup: 25,
    basePrice: 5000,
    addOns: [],
    inclusions: ["Guide", "Entry fee", "Transport"],
    exclusions: ["Lunch", "Personal items"],
    safetyNotes: ["Follow guide instructions", "No feeding without permission"],
    images: ["/images/activities/activity6.jpg", "/images/activities/activity7.jpg", "/images/activities/activity8.jpg"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const featuredPhotographers = [
  {
    _id: "1",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    genres: ["Wedding", "Portrait", "Travel"],
    hourlyRate: 15000,
    dayRate: 80000,
    portfolio: ["/images/photographers/photographer1.jpg", "/images/photographers/photographer2.jpg", "/images/photographers/photographer3.jpg"],
    serviceRadiusKm: 50,
    languages: ["English", "Sinhala"],
    equipment: ["Canon EOS R5", "Professional lighting"],
    bio: "Professional photographer with 10+ years experience",
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    genres: ["Event", "Corporate", "Fashion"],
    hourlyRate: 12000,
    dayRate: 70000,
    portfolio: ["/images/photographers/photographer2.jpg", "/images/photographers/photographer4.jpg", "/images/photographers/photographer1.jpg"],
    serviceRadiusKm: 75,
    languages: ["English", "Tamil"],
    equipment: ["Sony A7R IV", "Studio setup"],
    bio: "Creative event photographer specializing in corporate and fashion shoots",
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    genres: ["Nature", "Wildlife", "Landscape"],
    hourlyRate: 10000,
    dayRate: 60000,
    portfolio: ["/images/photographers/photographer3.jpg", "/images/photographers/photographer2.jpg", "/images/photographers/photographer4.jpg"],
    serviceRadiusKm: 100,
    languages: ["English", "Sinhala"],
    equipment: ["Nikon D850", "Telephoto lenses"],
    bio: "Award-winning nature photographer with expertise in wildlife and landscapes",
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider4" as unknown as mongoose.Types.ObjectId,
    genres: ["Portrait", "Family", "Maternity"],
    hourlyRate: 8000,
    dayRate: 50000,
    portfolio: ["/images/photographers/photographer4.jpg", "/images/photographers/photographer1.jpg", "/images/photographers/photographer3.jpg"],
    serviceRadiusKm: 40,
    languages: ["English", "Sinhala", "Tamil"],
    equipment: ["Canon 5D Mark IV", "Portrait lenses"],
    bio: "Specialized in family and portrait photography with a gentle, artistic approach",
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const featuredTours = [
  {
    _id: "1",
    title: "Classic Sri Lanka - 7 Days",
    nights: 7,
    cities: ["Colombo", "Kandy", "Nuwara Eliya", "Ella", "Mirissa", "Galle"],
    hotelTier: "premium" as const,
    basePricePerPerson: 125000,
    inclusions: ["Accommodation", "Transport", "Guide", "Meals"],
    exclusions: ["International flights", "Personal expenses"],
    images: ["/images/tours/tours1.jpg", "/images/tours/tours2.jpg", "/images/tours/tours3.jpg"],
    description: "Experience the best of Sri Lanka in this comprehensive 7-day tour",
    itinerary: [],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    title: "Cultural Heritage - 5 Days",
    nights: 5,
    cities: ["Anuradhapura", "Polonnaruwa", "Sigiriya", "Kandy", "Colombo"],
    hotelTier: "luxury" as const,
    basePricePerPerson: 95000,
    inclusions: ["Accommodation", "Transport", "Guide", "Entry fees", "Meals"],
    exclusions: ["International flights", "Personal expenses"],
    images: ["/images/tours/tours2.jpg", "/images/tours/tours4.jpg", "/images/tours/tours5.jpg"],
    description: "Discover Sri Lanka's rich cultural heritage and ancient cities",
    itinerary: [],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    title: "Wildlife Safari - 4 Days",
    nights: 4,
    cities: ["Colombo", "Yala", "Udawalawe", "Mirissa"],
    hotelTier: "premium" as const,
    basePricePerPerson: 85000,
    inclusions: ["Accommodation", "Transport", "Safari guide", "Park fees", "Meals"],
    exclusions: ["International flights", "Personal expenses"],
    images: ["/images/tours/tours3.jpg", "/images/tours/tours1.jpg", "/images/tours/tours2.jpg"],
    description: "Explore Sri Lanka's wildlife in its natural habitat",
    itinerary: [],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    title: "Hill Country Adventure - 6 Days",
    nights: 6,
    cities: ["Colombo", "Kandy", "Nuwara Eliya", "Ella", "Horton Plains", "Colombo"],
    hotelTier: "standard" as const,
    basePricePerPerson: 75000,
    inclusions: ["Accommodation", "Transport", "Guide", "Activities"],
    exclusions: ["International flights", "Personal expenses", "Meals"],
    images: ["/images/tours/tours4.jpg", "/images/tours/tours5.jpg", "/images/tours/tours1.jpg"],
    description: "Adventure through Sri Lanka's beautiful hill country",
    itinerary: [],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    title: "Beach Paradise - 5 Days",
    nights: 5,
    cities: ["Colombo", "Bentota", "Mirissa", "Galle", "Colombo"],
    hotelTier: "luxury" as const,
    basePricePerPerson: 90000,
    inclusions: ["Accommodation", "Transport", "Water activities", "Meals"],
    exclusions: ["International flights", "Personal expenses"],
    images: ["/images/tours/tours5.jpg", "/images/tours/tours3.jpg", "/images/tours/tours4.jpg"],
    description: "Relax and unwind on Sri Lanka's pristine beaches",
    itinerary: [],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "6",
    title: "Spice Garden Experience - 3 Days",
    nights: 3,
    cities: ["Colombo", "Kandy", "Matale", "Colombo"],
    hotelTier: "standard" as const,
    basePricePerPerson: 45000,
    inclusions: ["Accommodation", "Transport", "Guide", "Spice garden tour"],
    exclusions: ["International flights", "Personal expenses", "Meals"],
    images: ["/images/tours/tours1.jpg", "/images/tours/tours2.jpg", "/images/tours/tours3.jpg"],
    description: "Discover Sri Lanka's famous spices and traditional medicine",
    itinerary: [],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function HomePage() {
  const [searchTab, setSearchTab] = useState("cars");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [selectedPhotographer, setSelectedPhotographer] = useState<any>(null);
  const [selectedTour, setSelectedTour] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/background video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container h-full flex items-center justify-center">
          <div className="max-w-2xl text-white text-center">
            <h1 className="text-5xl font-bold mb-6 whitespace-nowrap">
              Discover Sri Lanka with{" "}
              <span className="text-yellow-400">Raksha</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Your trusted partner for premium travel experiences. Book chauffeured cars, 
              adventure activities, photographers, and curated tours across the island.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 hover:border-white/50 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl px-8 py-3 text-lg font-semibold"
              >
                Get Started
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="bg-transparent backdrop-blur-md border-2 border-white/50 text-white hover:bg-white/10 hover:border-white/70 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl px-8 py-3 text-lg font-semibold"
              >
                Explore
                </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Raksha?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference with our commitment to excellence and customer satisfaction
            </p>
          </div>
          
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl">
            <div 
              className={`group text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 cursor-pointer ${
                expandedCard === 'secure' ? 'scale-110 shadow-2xl shadow-primary/20' : ''
              }`}
              onClick={() => setExpandedCard(expandedCard === 'secure' ? null : 'secure')}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                Trusted & Secure
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Secure payments and verified providers ensure your peace of mind
              </p>
              {expandedCard === 'secure' && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">Security Features:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• SSL encrypted transactions</li>
                    <li>• Verified service providers</li>
                    <li>• Secure payment processing</li>
                    <li>• 24/7 fraud monitoring</li>
                    <li>• Money-back guarantee</li>
                  </ul>
                </div>
              )}
            </div>

            <div 
              className={`group text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 cursor-pointer ${
                expandedCard === 'support' ? 'scale-110 shadow-2xl shadow-primary/20' : ''
              }`}
              onClick={() => setExpandedCard(expandedCard === 'support' ? null : 'support')}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Clock className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                24/7 Support
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Round-the-clock customer support whenever you need assistance
              </p>
              {expandedCard === 'support' && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Support Channels:</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Live chat support</li>
                    <li>• WhatsApp messaging</li>
                    <li>• Phone support</li>
                    <li>• Email assistance</li>
                    <li>• Emergency hotline</li>
                  </ul>
                </div>
              )}
            </div>

            <div 
              className={`group text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 cursor-pointer ${
                expandedCard === 'guides' ? 'scale-110 shadow-2xl shadow-primary/20' : ''
              }`}
              onClick={() => setExpandedCard(expandedCard === 'guides' ? null : 'guides')}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                Expert Guides
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Professional and experienced guides for unforgettable experiences
              </p>
              {expandedCard === 'guides' && (
                <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-900 mb-2">Guide Qualifications:</h4>
                  <ul className="text-sm text-orange-800 space-y-1">
                    <li>• Licensed tour guides</li>
                    <li>• 5+ years experience</li>
                    <li>• Multilingual support</li>
                    <li>• Local expertise</li>
                    <li>• Safety certified</li>
                  </ul>
                </div>
              )}
            </div>

            <div 
              className={`group text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 cursor-pointer ${
                expandedCard === 'quality' ? 'scale-110 shadow-2xl shadow-primary/20' : ''
              }`}
              onClick={() => setExpandedCard(expandedCard === 'quality' ? null : 'quality')}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-amber-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-yellow-500 to-amber-600 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Star className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                Premium Quality
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Handpicked experiences and services for the discerning traveler
              </p>
              {expandedCard === 'quality' && (
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-900 mb-2">Quality Standards:</h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• Curated experiences</li>
                    <li>• Luxury accommodations</li>
                    <li>• Premium vehicles</li>
                    <li>• Quality assurance</li>
                    <li>• Customer satisfaction</li>
                  </ul>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular and highly-rated services across all categories
            </p>
          </div>

          {/* Featured Vehicles */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold">Featured Vehicles</h3>
              <Button variant="outline" asChild>
                <Link href="/cars">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVehicles.map((vehicle) => (
                <VehicleCard 
                  key={vehicle._id} 
                  vehicle={vehicle} 
                  onViewDetails={(vehicle) => {
                    setSelectedVehicle(vehicle);
                    setCurrentImageIndex(0);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Featured Activities */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold">Featured Activities</h3>
              <Button variant="outline" asChild>
                <Link href="/activities">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredActivities.map((activity) => (
                <ActivityCard 
                  key={activity._id} 
                  activity={activity} 
                  onViewDetails={(activity) => {
                    setSelectedActivity(activity);
                    setCurrentImageIndex(0);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Featured Photographers */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold">Featured Photographers</h3>
              <Button variant="outline" asChild>
                <Link href="/photographers">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPhotographers.map((photographer) => (
                <PhotographerCard 
                  key={photographer._id} 
                  photographer={photographer} 
                  onViewDetails={(photographer) => {
                    setSelectedPhotographer(photographer);
                    setCurrentImageIndex(0);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Featured Tours */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold">Featured Tours</h3>
              <Button variant="outline" asChild>
                <Link href="/tours">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTours.map((tour) => (
                <TourCard 
                  key={tour._id} 
                  tour={tour} 
                  onViewDetails={(tour) => {
                    setSelectedTour(tour);
                    setCurrentImageIndex(0);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Explore Sri Lanka?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/80">
            Join thousands of satisfied travelers who have experienced the best of Sri Lanka with Raksha
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Start Planning
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Vehicle Detail Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {selectedVehicle.make} {selectedVehicle.vehicleModel}
                  </h2>
                  <p className="text-lg text-gray-600">{selectedVehicle.year} • {selectedVehicle.category}</p>
                </div>
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Image Gallery */}
              <div className="mb-6">
                <div className="relative">
                  <Image
                    src={selectedVehicle.images[currentImageIndex]}
                    alt={`${selectedVehicle.make} ${selectedVehicle.vehicleModel}`}
                    width={800}
                    height={400}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                  {selectedVehicle.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === 0 ? selectedVehicle.images.length - 1 : prev - 1
                        )}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === selectedVehicle.images.length - 1 ? 0 : prev + 1
                        )}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>
                
                {/* Thumbnail Navigation */}
                {selectedVehicle.images.length > 1 && (
                  <div className="flex gap-2 mt-4 justify-center">
                    {selectedVehicle.images.map((image: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                          index === currentImageIndex ? 'border-primary' : 'border-gray-200'
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Vehicle Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Vehicle Specifications</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seats:</span>
                      <span className="font-medium">{selectedVehicle.seats}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Luggage:</span>
                      <span className="font-medium">{selectedVehicle.luggage} bags</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transmission:</span>
                      <span className="font-medium">{selectedVehicle.transmission}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Included KM:</span>
                      <span className="font-medium">{selectedVehicle.includedKm} km/day</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Pricing</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per Day:</span>
                      <span className="font-medium">Rs. {selectedVehicle.basePricePerDay.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per KM:</span>
                      <span className="font-medium">Rs. {selectedVehicle.pricePerKm}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per Hour:</span>
                      <span className="font-medium">Rs. {selectedVehicle.pricePerHour.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Excess KM Rate:</span>
                      <span className="font-medium">Rs. {selectedVehicle.excessKmRate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-4">Features</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedVehicle.features.map((feature: string, index: number) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button size="lg" className="flex-1">
                  Book Now
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {selectedActivity.title}
                  </h2>
                  <p className="text-lg text-gray-600">{selectedActivity.category} • {selectedActivity.difficulty}</p>
                </div>
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Image Gallery */}
              <div className="mb-6">
                <div className="relative">
                  <Image
                    src={selectedActivity.images[currentImageIndex]}
                    alt={selectedActivity.title}
                    width={800}
                    height={400}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                  {selectedActivity.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === 0 ? selectedActivity.images.length - 1 : prev - 1
                        )}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === selectedActivity.images.length - 1 ? 0 : prev + 1
                        )}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>
                
                {/* Thumbnail Navigation */}
                {selectedActivity.images.length > 1 && (
                  <div className="flex gap-2 mt-4 justify-center">
                    {selectedActivity.images.map((image: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                          index === currentImageIndex ? 'border-primary' : 'border-gray-200'
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Activity Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Activity Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{selectedActivity.durationHours} hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Max Group:</span>
                      <span className="font-medium">{selectedActivity.maxGroup} people</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Difficulty:</span>
                      <span className="font-medium">{selectedActivity.difficulty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{selectedActivity.category}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Pricing</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Price:</span>
                      <span className="font-medium">Rs. {selectedActivity.basePrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per Person:</span>
                      <span className="font-medium">Rs. {selectedActivity.basePrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Inclusions</h3>
                  <ul className="space-y-2">
                    {selectedActivity.inclusions.map((inclusion: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Exclusions</h3>
                  <ul className="space-y-2">
                    {selectedActivity.exclusions.map((exclusion: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-red-500">✗</span>
                        <span>{exclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Safety Notes */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-4">Safety Notes</h3>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <ul className="space-y-2">
                    {selectedActivity.safetyNotes.map((note: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="text-yellow-600">⚠️</span>
                        <span className="text-yellow-800">{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button size="lg" className="flex-1">
                  Book Now
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Photographer Detail Modal */}
      {selectedPhotographer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Professional Photographer
                  </h2>
                  <p className="text-lg text-gray-600">Portfolio & Services</p>
                </div>
                <button
                  onClick={() => setSelectedPhotographer(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Portfolio Gallery */}
              <div className="mb-6">
                <div className="relative">
                  <Image
                    src={selectedPhotographer.portfolio[currentImageIndex]}
                    alt="Photographer Portfolio"
                    width={800}
                    height={400}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                  {selectedPhotographer.portfolio.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === 0 ? selectedPhotographer.portfolio.length - 1 : prev - 1
                        )}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === selectedPhotographer.portfolio.length - 1 ? 0 : prev + 1
                        )}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>
                
                {/* Thumbnail Navigation */}
                {selectedPhotographer.portfolio.length > 1 && (
                  <div className="flex gap-2 mt-4 justify-center">
                    {selectedPhotographer.portfolio.map((image: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                          index === currentImageIndex ? 'border-primary' : 'border-gray-200'
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`Portfolio ${index + 1}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Photographer Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Services</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Genres:</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedPhotographer.genres.map((genre: string, index: number) => (
                          <span key={index} className="px-2 py-1 bg-primary/10 text-primary rounded text-sm">
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service Radius:</span>
                      <span className="font-medium">{selectedPhotographer.serviceRadiusKm} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Languages:</span>
                      <span className="font-medium">{selectedPhotographer.languages.join(", ")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Pricing</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Hourly Rate:</span>
                      <span className="font-medium">Rs. {selectedPhotographer.hourlyRate.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Day Rate:</span>
                      <span className="font-medium">Rs. {selectedPhotographer.dayRate.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Equipment & Bio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Equipment</h3>
                  <ul className="space-y-2">
                    {selectedPhotographer.equipment.map((item: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-blue-500">📷</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">About</h3>
                  <p className="text-gray-600">{selectedPhotographer.bio}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button size="lg" className="flex-1">
                  Book Session
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tour Detail Modal */}
      {selectedTour && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {selectedTour.title}
                  </h2>
                  <p className="text-lg text-gray-600">{selectedTour.nights} nights • {selectedTour.hotelTier} hotels</p>
                </div>
                <button
                  onClick={() => setSelectedTour(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Image Gallery */}
              <div className="mb-6">
                <div className="relative">
                  <Image
                    src={selectedTour.images[currentImageIndex]}
                    alt={selectedTour.title}
                    width={800}
                    height={400}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                  {selectedTour.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === 0 ? selectedTour.images.length - 1 : prev - 1
                        )}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        ←
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => 
                          prev === selectedTour.images.length - 1 ? 0 : prev + 1
                        )}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>
                
                {/* Thumbnail Navigation */}
                {selectedTour.images.length > 1 && (
                  <div className="flex gap-2 mt-4 justify-center">
                    {selectedTour.images.map((image: string, index: number) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                          index === currentImageIndex ? 'border-primary' : 'border-gray-200'
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`Tour ${index + 1}`}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Tour Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Tour Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{selectedTour.nights} nights</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cities:</span>
                      <span className="font-medium">{selectedTour.cities.length} cities</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Hotel Tier:</span>
                      <span className="font-medium capitalize">{selectedTour.hotelTier}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cities Visited:</span>
                      <span className="font-medium">{selectedTour.cities.join(", ")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Pricing</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Per Person:</span>
                      <span className="font-medium">Rs. {selectedTour.basePricePerPerson.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total for 2:</span>
                      <span className="font-medium">Rs. {(selectedTour.basePricePerPerson * 2).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Inclusions</h3>
                  <ul className="space-y-2">
                    {selectedTour.inclusions.map((inclusion: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span>{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Exclusions</h3>
                  <ul className="space-y-2">
                    {selectedTour.exclusions.map((exclusion: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-red-500">✗</span>
                        <span>{exclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Description */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-4">Description</h3>
                <p className="text-gray-600">{selectedTour.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button size="lg" className="flex-1">
                  Book Tour
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}