"use client";

import { useState } from "react";
import mongoose from "mongoose";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List, MapPin, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Mock data - will be replaced with real data from API
const activities = [
  {
    _id: "1",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    title: "Sigiriya Rock Climbing",
    description: "Climb the ancient rock fortress of Sigiriya with professional guides",
    location: "Sigiriya",
    category: "Adventure",
    difficulty: "Moderate" as const,
    durationHours: 4,
    maxGroup: 8,
    minParticipants: 2,
    images: ["/images/activities/sigiriya1.jpg", "/images/activities/sigiriya2.jpg", "/images/activities/sigiriya3.jpg"],
    basePrice: 15000,
    pricePerPerson: 15000,
    inclusions: ["Professional Guide", "Safety Equipment", "Water", "Transportation"],
    exclusions: ["Personal Gear", "Tips", "Optional Activities"],
    safetyNotes: ["Wear comfortable shoes", "Bring sunscreen", "Follow guide instructions"],
    addOns: [
      { name: "Professional Photography", price: 5000 },
      { name: "Lunch Package", price: 2000 }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    title: "Ella Train Journey",
    description: "Experience the scenic train ride through tea plantations",
    location: "Ella",
    category: "Cultural",
    difficulty: "Easy" as const,
    durationHours: 6,
    maxGroup: 20,
    minParticipants: 1,
    images: ["/images/activities/ella1.jpg", "/images/activities/ella2.jpg", "/images/activities/ella3.jpg"],
    basePrice: 8000,
    pricePerPerson: 8000,
    inclusions: ["Train Tickets", "Guide", "Lunch", "Transportation"],
    exclusions: ["Personal Expenses", "Tips", "Optional Activities"],
    safetyNotes: ["Hold on to handrails", "Stay seated during journey", "Keep belongings secure"],
    addOns: [
      { name: "First Class Upgrade", price: 3000 },
      { name: "Professional Photography", price: 4000 }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    title: "Whale Watching",
    description: "Spot blue whales and dolphins in their natural habitat",
    location: "Mirissa",
    category: "Wildlife",
    difficulty: "Easy" as const,
    durationHours: 5,
    maxGroup: 15,
    minParticipants: 2,
    images: ["/images/activities/whale1.jpg", "/images/activities/whale2.jpg", "/images/activities/whale3.jpg"],
    basePrice: 12000,
    pricePerPerson: 12000,
    inclusions: ["Boat Ride", "Life Jackets", "Breakfast", "Guide"],
    exclusions: ["Personal Expenses", "Tips", "Camera Rental"],
    safetyNotes: ["Wear life jacket at all times", "Follow crew instructions", "Stay seated during rough seas"],
    addOns: [
      { name: "Underwater Camera Rental", price: 3000 },
      { name: "Professional Photography", price: 6000 }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    title: "Safari Adventure",
    description: "Wildlife safari in Yala National Park",
    location: "Yala",
    category: "Wildlife",
    difficulty: "Easy" as const,
    durationHours: 8,
    maxGroup: 6,
    minParticipants: 2,
    images: ["/images/activities/safari1.jpg", "/images/activities/safari2.jpg", "/images/activities/safari3.jpg"],
    basePrice: 20000,
    pricePerPerson: 20000,
    inclusions: ["Jeep Safari", "Park Entry", "Guide", "Lunch"],
    exclusions: ["Personal Expenses", "Tips", "Camera Fees"],
    safetyNotes: ["Stay inside vehicle", "No feeding animals", "Follow guide instructions"],
    addOns: [
      { name: "Binocular Rental", price: 2000 },
      { name: "Professional Photography", price: 8000 }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    title: "Temple Tour",
    description: "Visit ancient Buddhist temples and cultural sites",
    location: "Kandy",
    category: "Cultural",
    difficulty: "Easy" as const,
    durationHours: 6,
    maxGroup: 12,
    minParticipants: 2,
    images: ["/images/activities/temple1.jpg", "/images/activities/temple2.jpg", "/images/activities/temple3.jpg"],
    basePrice: 10000,
    pricePerPerson: 10000,
    inclusions: ["Guide", "Transportation", "Entry Fees", "Lunch"],
    exclusions: ["Personal Expenses", "Tips", "Donations"],
    safetyNotes: ["Dress modestly", "Remove shoes at temples", "Respect religious customs"],
    addOns: [
      { name: "Traditional Costume Rental", price: 3000 },
      { name: "Professional Photography", price: 5000 }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "6",
    providerId: "provider3" as unknown as mongoose.Types.ObjectId,
    title: "Tea Plantation Tour",
    description: "Learn about tea production and taste fresh Ceylon tea",
    location: "Nuwara Eliya",
    category: "Cultural",
    difficulty: "Easy" as const,
    durationHours: 4,
    maxGroup: 10,
    minParticipants: 2,
    images: ["/images/activities/tea1.jpg", "/images/activities/tea2.jpg", "/images/activities/tea3.jpg"],
    basePrice: 7000,
    pricePerPerson: 7000,
    inclusions: ["Factory Tour", "Tea Tasting", "Guide", "Transportation"],
    exclusions: ["Personal Expenses", "Tips", "Tea Purchases"],
    safetyNotes: ["Wear comfortable walking shoes", "Follow factory safety rules", "No smoking in factory"],
    addOns: [
      { name: "Tea Tasting Premium Package", price: 2000 },
      { name: "Professional Photography", price: 4000 }
    ],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const categories = ["All", "Adventure", "Cultural", "Wildlife", "Nature", "Religious"];
const difficulties = ["All", "Easy", "Moderate", "Hard"];
const priceRanges = [
  { label: "All Prices", value: "all" },
  { label: "Under LKR 10,000", value: "0-10000" },
  { label: "LKR 10,000 - 15,000", value: "10000-15000" },
  { label: "LKR 15,000 - 20,000", value: "15000-20000" },
  { label: "Over LKR 20,000", value: "20000+" },
];

export default function ActivitiesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || activity.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || activity.difficulty === selectedDifficulty;
    
    let matchesPrice = true;
    if (selectedPriceRange !== "all") {
      const [min, max] = selectedPriceRange.split("-").map(Number);
      if (max) {
        matchesPrice = activity.basePrice >= min && activity.basePrice <= max;
      } else {
        matchesPrice = activity.basePrice >= min;
      }
    }

    return matchesSearch && matchesCategory && matchesDifficulty && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Adventure Activities</h1>
          <p className="text-muted-foreground">
            Discover exciting activities and experiences across Sri Lanka
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search activities, locations, or descriptions..."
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
            {filteredActivities.length} activit{filteredActivities.length !== 1 ? "ies" : "y"} found
          </p>
          <div className="flex gap-2">
            <Badge variant="outline">{selectedCategory}</Badge>
            {selectedDifficulty !== "All" && (
              <Badge variant="outline">{selectedDifficulty}</Badge>
            )}
            {selectedPriceRange !== "all" && (
              <Badge variant="outline">
                {priceRanges.find(r => r.value === selectedPriceRange)?.label}
              </Badge>
            )}
          </div>
        </div>

        {/* Activity Grid/List */}
        {filteredActivities.length > 0 ? (
          <div className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }>
            {filteredActivities.map((activity) => (
              <ActivityCard
                key={activity._id}
                activity={activity}
                className={viewMode === "list" ? "flex flex-row" : ""}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No activities found matching your criteria</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedDifficulty("All");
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
