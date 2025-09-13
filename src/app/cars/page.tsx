"use client";

import { useState } from "react";
import mongoose from "mongoose";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Mock data - will be replaced with real data from API
const vehicles = [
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
    features: ["AC", "WiFi", "Water", "Driver", "Child Seat"],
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
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    make: "Toyota",
    vehicleModel: "Camry",
    year: 2023,
    category: "Sedan Cars" as const,
    seats: 5,
    luggage: 2,
    transmission: "Automatic" as const,
    images: ["/images/vehicles/car2.jpg", "/images/vehicles/car2side.jpg", "/images/vehicles/car2back.jpg"],
    basePricePerDay: 25000,
    pricePerKm: 100,
    pricePerHour: 1500,
    includedKm: 200,
    excessKmRate: 150,
    features: ["AC", "Water", "Driver"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    providerId: "provider1" as unknown as mongoose.Types.ObjectId,
    make: "Toyota",
    vehicleModel: "Hiace",
    year: 2023,
    category: "Mini Coaches" as const,
    seats: 12,
    luggage: 6,
    transmission: "Manual" as const,
    images: ["/images/vehicles/van1front.jpg", "/images/vehicles/van1side.jpg", "/images/vehicles/van2.jpg"],
    basePricePerDay: 30000,
    pricePerKm: 120,
    pricePerHour: 1800,
    includedKm: 200,
    excessKmRate: 160,
    features: ["AC", "Water", "Driver", "Microphone"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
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
    _id: "6",
    providerId: "provider2" as unknown as mongoose.Types.ObjectId,
    make: "BMW",
    vehicleModel: "X5",
    year: 2023,
    category: "Super Luxury SUVs" as const,
    seats: 5,
    luggage: 3,
    transmission: "Automatic" as const,
    images: ["/images/vehicles/bmw1.jpg", "/images/vehicles/bmw2.jpg", "/images/vehicles/bmw3.jpg"],
    basePricePerDay: 50000,
    pricePerKm: 180,
    pricePerHour: 3000,
    includedKm: 200,
    excessKmRate: 220,
    features: ["AC", "WiFi", "Water", "Driver", "Leather Seats"],
    isAvailable: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const categories = ["All", "Super Luxury SUVs", "Luxury SUVs", "Sedan Cars", "Mini Coaches"];
const priceRanges = [
  { label: "All Prices", value: "all" },
  { label: "Under LKR 25,000", value: "0-25000" },
  { label: "LKR 25,000 - 35,000", value: "25000-35000" },
  { label: "LKR 35,000 - 45,000", value: "35000-45000" },
  { label: "Over LKR 45,000", value: "45000+" },
];

export default function CarsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch = vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || vehicle.category === selectedCategory;
    
    let matchesPrice = true;
    if (selectedPriceRange !== "all") {
      const [min, max] = selectedPriceRange.split("-").map(Number);
      if (max) {
        matchesPrice = vehicle.basePricePerDay >= min && vehicle.basePricePerDay <= max;
      } else {
        matchesPrice = vehicle.basePricePerDay >= min;
      }
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Chauffeured Cars</h1>
          <p className="text-muted-foreground">
            Choose from our premium collection of vehicles for your Sri Lankan adventure
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by make, model, or features..."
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? "s" : ""} found
          </p>
          <div className="flex gap-2">
            <Badge variant="outline">{selectedCategory}</Badge>
            {selectedPriceRange !== "all" && (
              <Badge variant="outline">
                {priceRanges.find(r => r.value === selectedPriceRange)?.label}
              </Badge>
            )}
          </div>
        </div>

        {/* Vehicle Grid/List */}
        {filteredVehicles.length > 0 ? (
          <div className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }>
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle._id}
                vehicle={vehicle}
                className={viewMode === "list" ? "flex flex-row" : ""}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No vehicles found matching your criteria</p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory("All");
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
