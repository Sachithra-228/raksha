"use client";

import { useState } from "react";
import mongoose from "mongoose";
import { TourCard } from "@/components/cards/TourCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List, MapPin, Clock, Users, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Mock data - will be replaced with real data from API
const tours = [
  {
    _id: "1",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    title: "Cultural Triangle Tour",
    description: "Explore ancient cities of Anuradhapura, Polonnaruwa, and Sigiriya",
    nights: 2,
    maxParticipants: 12,
    minParticipants: 2,
    difficulty: "Moderate" as const,
    category: "Cultural" as const,
    cities: ["Anuradhapura", "Polonnaruwa", "Sigiriya"],
    images: ["/images/tours/cultural1.jpg", "/images/tours/cultural2.jpg", "/images/tours/cultural3.jpg"],
    basePricePerPerson: 45000,
    inclusions: ["Transportation", "Accommodation", "Meals", "Guide", "Entry Fees"],
    exclusions: ["Personal Expenses", "Tips", "Optional Activities"],
    highlights: ["Ancient Temples", "Rock Fortress", "UNESCO Sites"],
    hotelTier: "luxury" as const,
    itinerary: [
      { day: 1, city: "Anuradhapura", activities: ["Visit Sacred Bodhi Tree", "Explore Ancient Ruins"], accommodation: "Luxury Hotel" },
      { day: 2, city: "Polonnaruwa", activities: ["Ancient City Tour", "Museum Visit"], accommodation: "Luxury Hotel" },
      { day: 3, city: "Sigiriya", activities: ["Rock Fortress Climb", "Fresco Paintings"] }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    title: "Hill Country Adventure",
    description: "Discover tea plantations, waterfalls, and scenic train rides",
    nights: 3,
    maxParticipants: 10,
    minParticipants: 2,
    difficulty: "Easy" as const,
    category: "Adventure" as const,
    cities: ["Kandy", "Nuwara Eliya", "Ella"],
    images: ["/images/tours/hill1.jpg", "/images/tours/hill2.jpg", "/images/tours/hill3.jpg"],
    basePricePerPerson: 38000,
    inclusions: ["Transportation", "Accommodation", "Meals", "Guide", "Train Tickets"],
    exclusions: ["Personal Expenses", "Tips", "Optional Activities"],
    highlights: ["Tea Plantations", "Waterfalls", "Scenic Train Ride"],
    hotelTier: "premium" as const,
    itinerary: [
      { day: 1, city: "Kandy", activities: ["Temple of the Tooth", "Cultural Show"], accommodation: "Premium Hotel" },
      { day: 2, city: "Nuwara Eliya", activities: ["Tea Plantation Tour", "Horton Plains"], accommodation: "Premium Hotel" },
      { day: 3, city: "Ella", activities: ["Nine Arch Bridge", "Little Adam's Peak"], accommodation: "Premium Hotel" },
      { day: 4, city: "Ella", activities: ["Train Journey", "Waterfall Visit"] }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    title: "Wildlife Safari Experience",
    description: "Yala and Udawalawe National Parks with wildlife encounters",
    nights: 1,
    maxParticipants: 8,
    minParticipants: 2,
    difficulty: "Easy" as const,
    category: "Wildlife" as const,
    cities: ["Yala", "Udawalawe"],
    images: ["/images/tours/wildlife1.jpg", "/images/tours/wildlife2.jpg", "/images/tours/wildlife3.jpg"],
    basePricePerPerson: 32000,
    inclusions: ["Safari Jeep", "Accommodation", "Meals", "Guide", "Park Entry"],
    exclusions: ["Personal Expenses", "Tips", "Camera Fees"],
    highlights: ["Leopard Spotting", "Elephant Herds", "Bird Watching"],
    hotelTier: "standard" as const,
    itinerary: [
      { day: 1, city: "Yala", activities: ["Morning Safari", "Evening Safari"], accommodation: "Safari Lodge" },
      { day: 2, city: "Udawalawe", activities: ["Elephant Transit Home", "Safari Tour"] }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    title: "Beach Paradise Tour",
    description: "Coastal beauty from Galle to Mirissa with whale watching",
    nights: 2,
    maxParticipants: 15,
    minParticipants: 2,
    difficulty: "Easy" as const,
    category: "Beach" as const,
    cities: ["Galle", "Mirissa", "Unawatuna"],
    images: ["/images/tours/beach1.jpg", "/images/tours/beach2.jpg", "/images/tours/beach3.jpg"],
    basePricePerPerson: 28000,
    inclusions: ["Transportation", "Accommodation", "Meals", "Guide", "Whale Watching"],
    exclusions: ["Personal Expenses", "Tips", "Water Sports"],
    highlights: ["Historic Galle Fort", "Whale Watching", "Beach Relaxation"],
    hotelTier: "premium" as const,
    itinerary: [
      { day: 1, city: "Galle", activities: ["Galle Fort Tour", "Lighthouse Visit"], accommodation: "Beach Resort" },
      { day: 2, city: "Mirissa", activities: ["Whale Watching", "Beach Time"], accommodation: "Beach Resort" },
      { day: 3, city: "Unawatuna", activities: ["Beach Relaxation", "Snorkeling"] }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    title: "Spiritual Journey",
    description: "Sacred sites and temples across the island",
    nights: 4,
    maxParticipants: 20,
    minParticipants: 2,
    difficulty: "Easy" as const,
    category: "Spiritual" as const,
    cities: ["Kandy", "Anuradhapura", "Polonnaruwa", "Dambulla"],
    images: ["/images/tours/spiritual1.jpg", "/images/tours/spiritual2.jpg", "/images/tours/spiritual3.jpg"],
    basePricePerPerson: 35000,
    inclusions: ["Transportation", "Accommodation", "Meals", "Guide", "Temple Visits"],
    exclusions: ["Personal Expenses", "Tips", "Donations"],
    highlights: ["Temple of the Tooth", "Sacred Bodhi Tree", "Cave Temples"],
    hotelTier: "standard" as const,
    itinerary: [
      { day: 1, city: "Kandy", activities: ["Temple of the Tooth", "Cultural Show"], accommodation: "Standard Hotel" },
      { day: 2, city: "Anuradhapura", activities: ["Sacred Bodhi Tree", "Ancient Ruins"], accommodation: "Standard Hotel" },
      { day: 3, city: "Polonnaruwa", activities: ["Ancient City Tour", "Museum Visit"], accommodation: "Standard Hotel" },
      { day: 4, city: "Dambulla", activities: ["Cave Temples", "Golden Temple"], accommodation: "Standard Hotel" },
      { day: 5, city: "Dambulla", activities: ["Morning Prayers", "Temple Blessing"] }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "6",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    title: "Adventure Trekking",
    description: "Hiking through mountains and national parks",
    nights: 3,
    maxParticipants: 6,
    minParticipants: 2,
    difficulty: "Challenging" as const,
    category: "Adventure" as const,
    cities: ["Horton Plains", "Adam's Peak", "Knuckles Range"],
    images: ["/images/tours/trek1.jpg", "/images/tours/trek2.jpg", "/images/tours/trek3.jpg"],
    basePricePerPerson: 42000,
    inclusions: ["Transportation", "Camping Equipment", "Meals", "Guide", "Park Entry"],
    exclusions: ["Personal Gear", "Tips", "Optional Activities"],
    highlights: ["World's End", "Sunrise Views", "Mountain Trails"],
    hotelTier: "standard" as const,
    itinerary: [
      { day: 1, city: "Horton Plains", activities: ["World's End Hike", "Baker's Falls"], accommodation: "Mountain Lodge" },
      { day: 2, city: "Adam's Peak", activities: ["Night Climb", "Sunrise View"], accommodation: "Mountain Lodge" },
      { day: 3, city: "Knuckles Range", activities: ["Mountain Trekking", "Nature Walk"], accommodation: "Mountain Lodge" },
      { day: 4, city: "Knuckles Range", activities: ["Final Trek", "Descent"] }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const categories = ["All", "Cultural", "Adventure", "Wildlife", "Beach", "Spiritual", "Nature"];
const difficulties = ["All", "Easy", "Moderate", "Hard"];
const durations = ["All", "1", "2", "3", "4", "5+"];
const priceRanges = [
  { label: "All Prices", value: "all" },
  { label: "Under LKR 30,000", value: "0-30000" },
  { label: "LKR 30,000 - 40,000", value: "30000-40000" },
  { label: "LKR 40,000 - 50,000", value: "40000-50000" },
  { label: "Over LKR 50,000", value: "50000+" },
];

export default function ToursPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedDuration, setSelectedDuration] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredTours = tours.filter((tour) => {
    const matchesSearch = tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.cities.some(city => 
                           city.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    const matchesCategory = selectedCategory === "All" || tour.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || tour.difficulty === selectedDifficulty;
    const matchesDuration = selectedDuration === "All" || tour.nights.toString() === selectedDuration.replace(" days", "");
    
    let matchesPrice = true;
    if (selectedPriceRange !== "all") {
      const [min, max] = selectedPriceRange.split("-").map(Number);
      if (max) {
        matchesPrice = tour.basePricePerPerson >= min && tour.basePricePerPerson <= max;
      } else {
        matchesPrice = tour.basePricePerPerson >= min;
      }
    }

    return matchesSearch && matchesCategory && matchesDifficulty && matchesDuration && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Curated Tours</h1>
          <p className="text-muted-foreground">
            Discover Sri Lanka through our expertly crafted tour packages
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search tours, locations, or descriptions..."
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
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Difficulty</label>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {difficulties.map((difficulty) => (
                          <SelectItem key={difficulty} value={difficulty}>
                            {difficulty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Duration</label>
                    <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {durations.map((duration) => (
                          <SelectItem key={duration} value={duration}>
                            {duration}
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
                        setSelectedCategory("All");
                        setSelectedDifficulty("All");
                        setSelectedDuration("All");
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
            {filteredTours.length} tour{filteredTours.length !== 1 ? "s" : ""} found
          </p>
          <div className="flex gap-2">
            <Badge variant="outline">{selectedCategory}</Badge>
            {selectedDifficulty !== "All" && (
              <Badge variant="outline">{selectedDifficulty}</Badge>
            )}
            {selectedDuration !== "All" && (
              <Badge variant="outline">{selectedDuration}</Badge>
            )}
            {selectedPriceRange !== "all" && (
              <Badge variant="outline">
                {priceRanges.find(r => r.value === selectedPriceRange)?.label}
              </Badge>
            )}
          </div>
        </div>

        {/* Tour Grid/List */}
        {filteredTours.length > 0 ? (
          <div className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }>
            {filteredTours.map((tour) => (
              <TourCard
                key={tour._id}
                tour={tour}
                className={viewMode === "list" ? "flex flex-row" : ""}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No tours found matching your criteria</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedDifficulty("All");
                setSelectedDuration("All");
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
