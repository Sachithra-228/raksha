"use client";

import { useState } from "react";
import mongoose from "mongoose";
import { PhotographerCard } from "@/components/cards/PhotographerCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List, Camera, Star, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Mock data - will be replaced with real data from API
const photographers = [
  {
    _id: "1",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    name: "Sarah Perera",
    genres: ["Wedding", "Portrait", "Event"],
    location: "Colombo",
    experience: "5 years",
    rating: 4.9,
    totalBookings: 150,
    portfolio: ["/images/photographers/sarah1.jpg", "/images/photographers/sarah2.jpg", "/images/photographers/sarah3.jpg"],
    bio: "Professional wedding and portrait photographer with 5 years of experience",
    basePrice: 25000,
    hourlyRate: 8000,
    dayRate: 25000,
    serviceRadiusKm: 50,
    languages: ["English", "Sinhala", "Tamil"],
    equipment: ["Canon EOS R5", "Sony A7R IV", "Professional Lighting"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    name: "David Fernando",
    genres: ["Landscape", "Travel", "Nature"],
    location: "Kandy",
    experience: "8 years",
    rating: 4.8,
    totalBookings: 200,
    portfolio: ["/images/photographers/david1.jpg", "/images/photographers/david2.jpg", "/images/photographers/david3.jpg"],
    bio: "Award-winning landscape photographer specializing in Sri Lankan beauty",
    basePrice: 20000,
    hourlyRate: 6000,
    dayRate: 20000,
    serviceRadiusKm: 100,
    languages: ["English", "Sinhala"],
    equipment: ["Nikon D850", "Drone", "Wide-angle Lenses"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    name: "Priya Silva",
    genres: ["Fashion", "Commercial", "Portrait"],
    location: "Galle",
    experience: "6 years",
    rating: 4.7,
    totalBookings: 120,
    portfolio: ["/images/photographers/priya1.jpg", "/images/photographers/priya2.jpg", "/images/photographers/priya3.jpg"],
    bio: "Creative fashion and commercial photographer with a unique artistic vision",
    basePrice: 30000,
    hourlyRate: 10000,
    dayRate: 30000,
    serviceRadiusKm: 75,
    languages: ["English", "Sinhala", "Tamil"],
    equipment: ["Sony A7R IV", "Studio Lighting", "Backdrop Collection"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    name: "Rajesh Kumar",
    genres: ["Event", "Corporate", "Sports"],
    location: "Negombo",
    experience: "10 years",
    rating: 4.9,
    totalBookings: 300,
    portfolio: ["/images/photographers/rajesh1.jpg", "/images/photographers/rajesh2.jpg", "/images/photographers/rajesh3.jpg"],
    bio: "Experienced event photographer covering corporate events and sports",
    basePrice: 18000,
    hourlyRate: 5000,
    dayRate: 18000,
    serviceRadiusKm: 60,
    languages: ["English", "Tamil", "Sinhala"],
    equipment: ["Canon 5D Mark IV", "Telephoto Lenses", "Action Camera"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    name: "Anjali Wickramasinghe",
    genres: ["Wedding", "Maternity", "Family"],
    location: "Colombo",
    experience: "7 years",
    rating: 4.8,
    totalBookings: 180,
    portfolio: ["/images/photographers/anjali1.jpg", "/images/photographers/anjali2.jpg", "/images/photographers/anjali3.jpg"],
    bio: "Specialized in capturing precious moments and family memories",
    basePrice: 22000,
    hourlyRate: 7000,
    dayRate: 22000,
    serviceRadiusKm: 40,
    languages: ["English", "Sinhala"],
    equipment: ["Canon EOS R6", "Portrait Lenses", "Softbox Lighting"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "6",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    name: "Michael Dias",
    genres: ["Architecture", "Interior", "Real Estate"],
    location: "Colombo",
    experience: "4 years",
    rating: 4.6,
    totalBookings: 80,
    portfolio: ["/images/photographers/michael1.jpg", "/images/photographers/michael2.jpg", "/images/photographers/michael3.jpg"],
    bio: "Professional architectural and interior photographer",
    basePrice: 15000,
    hourlyRate: 4000,
    dayRate: 15000,
    serviceRadiusKm: 30,
    languages: ["English", "Sinhala"],
    equipment: ["Canon EOS R5", "Tilt-Shift Lenses", "Tripod System"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const specializations = ["All", "Wedding", "Portrait", "Event", "Landscape", "Travel", "Nature", "Fashion", "Commercial", "Corporate", "Sports", "Maternity", "Family", "Architecture", "Interior", "Real Estate"];
const locations = ["All", "Colombo", "Kandy", "Galle", "Negombo", "Ella", "Sigiriya"];
const priceRanges = [
  { label: "All Prices", value: "all" },
  { label: "Under LKR 15,000", value: "0-15000" },
  { label: "LKR 15,000 - 25,000", value: "15000-25000" },
  { label: "LKR 25,000 - 35,000", value: "25000-35000" },
  { label: "Over LKR 35,000", value: "35000+" },
];

export default function PhotographersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredPhotographers = photographers.filter((photographer) => {
    const matchesSearch = photographer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photographer.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photographer.genres.some(genre => 
                           genre.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    const matchesSpecialization = selectedSpecialization === "All" || 
                                 photographer.genres.includes(selectedSpecialization);
    const matchesLocation = selectedLocation === "All" || photographer.location === selectedLocation;
    
    let matchesPrice = true;
    if (selectedPriceRange !== "all") {
      const [min, max] = selectedPriceRange.split("-").map(Number);
      if (max) {
        matchesPrice = photographer.dayRate >= min && photographer.dayRate <= max;
      } else {
        matchesPrice = photographer.dayRate >= min;
      }
    }

    return matchesSearch && matchesSpecialization && matchesLocation && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Professional Photographers</h1>
          <p className="text-muted-foreground">
            Find the perfect photographer for your special moments
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search photographers, specializations, or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:w-auto"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Specialization</label>
                    <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {specializations.map((specialization) => (
                          <SelectItem key={specialization} value={specialization}>
                            {specialization}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Price Range</label>
                    <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {priceRanges.map((range) => (
                          <SelectItem key={range.value} value={range.value}>
                            {range.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedSpecialization("All");
                        setSelectedLocation("All");
                        setSelectedPriceRange("all");
                        setSearchTerm("");
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredPhotographers.length} photographer{filteredPhotographers.length !== 1 ? "s" : ""} found
          </p>
          <div className="flex gap-2">
            <Badge variant="outline">{selectedSpecialization}</Badge>
            {selectedLocation !== "All" && (
              <Badge variant="outline">{selectedLocation}</Badge>
            )}
            {selectedPriceRange !== "all" && (
              <Badge variant="outline">
                {priceRanges.find(r => r.value === selectedPriceRange)?.label}
              </Badge>
            )}
          </div>
        </div>

        {/* Photographer Grid/List */}
        {filteredPhotographers.length > 0 ? (
          <div className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }>
            {filteredPhotographers.map((photographer) => (
              <PhotographerCard
                key={photographer._id}
                photographer={photographer}
                className={viewMode === "list" ? "flex flex-row" : ""}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No photographers found matching your criteria</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedSpecialization("All");
                setSelectedLocation("All");
                setSelectedPriceRange("all");
                setSearchTerm("");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
