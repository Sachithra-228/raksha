"use client";

import { useState } from "react";
import mongoose from "mongoose";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingWidget } from "@/components/ui/BookingWidget";
import { Star, Users, Luggage, MapPin, Settings } from "lucide-react";

// Mock data - will be replaced with real data from API
const vehicle = {
  _id: "1",
  make: "Toyota",
  vehicleModel: "Land Cruiser",
  year: 2023,
  category: "Super Luxury SUVs" as const,
  seats: 7,
  luggage: 4,
  transmission: "Automatic" as const,
  images: [
    "/placeholder-vehicle.svg",
  ],
  basePricePerDay: 45000,
  pricePerKm: 150,
  pricePerHour: 2500,
  includedKm: 200,
  excessKmRate: 200,
  features: ["AC", "WiFi", "Water", "Driver", "Child Seat", "GPS Navigation"],
  provider: {
    name: "Premium Car Rentals",
    rating: 4.8,
    totalBookings: 150,
  },
  description: "Experience luxury and comfort with our premium Toyota Land Cruiser. Perfect for family trips and group adventures across Sri Lanka. Equipped with modern amenities and driven by experienced professionals.",
};

const reviews = [
  {
    id: "1",
    user: "John Doe",
    rating: 5,
    comment: "Excellent service! The driver was professional and the vehicle was in perfect condition.",
    date: "2024-01-15",
  },
  {
    id: "2",
    user: "Sarah Wilson",
    rating: 5,
    comment: "Great experience. The car was clean and comfortable for our family trip.",
    date: "2024-01-10",
  },
  {
    id: "3",
    user: "Mike Johnson",
    rating: 4,
    comment: "Good service overall. The driver was knowledgeable about local attractions.",
    date: "2024-01-05",
  },
];

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const [selectedImage, setSelectedImage] = useState(0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleBook = (bookingData: {
    startDate: Date;
    endDate: Date;
    guests: number;
    addOns: Array<{ name: string; price: number; quantity: number }>;
  }) => {
    // Handle booking logic here
    console.log("Booking data:", bookingData);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/cars" className="hover:text-foreground">Cars</Link>
            <span>/</span>
            <span className="text-foreground">{vehicle.make} {vehicle.vehicleModel}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={vehicle.images[selectedImage] || "/placeholder-vehicle.svg"}
                  alt={`${vehicle.make} ${vehicle.vehicleModel}`}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex space-x-2">
                {vehicle.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-16 overflow-hidden rounded-md border-2 ${
                      selectedImage === index ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${vehicle.make} ${vehicle.vehicleModel} ${index + 1}`}
                      width={80}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">
                      {vehicle.make} {vehicle.vehicleModel}
                    </h1>
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <span>{vehicle.year}</span>
                      <span>•</span>
                      <span>{vehicle.transmission}</span>
                      <span>•</span>
                      <Badge variant="secondary">{vehicle.category}</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold">{formatPrice(vehicle.basePricePerDay)}</p>
                    <p className="text-sm text-muted-foreground">per day</p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">{vehicle.description}</p>

                {/* Provider Info */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{vehicle.provider.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{vehicle.provider.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{vehicle.provider.totalBookings} bookings</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Specifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{vehicle.seats} Seats</p>
                        <p className="text-xs text-muted-foreground">Passenger capacity</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Luggage className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{vehicle.luggage} Bags</p>
                        <p className="text-xs text-muted-foreground">Luggage space</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Settings className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{vehicle.transmission}</p>
                        <p className="text-xs text-muted-foreground">Transmission</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{vehicle.includedKm} km</p>
                        <p className="text-xs text-muted-foreground">Included daily</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Features & Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {vehicle.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pricing Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Pricing Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Base price per day</span>
                      <span className="font-medium">{formatPrice(vehicle.basePricePerDay)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price per km (excess)</span>
                      <span className="font-medium">{formatPrice(vehicle.pricePerKm)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price per hour</span>
                      <span className="font-medium">{formatPrice(vehicle.pricePerHour)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Included km per day</span>
                      <span className="font-medium">{vehicle.includedKm} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Excess km rate</span>
                      <span className="font-medium">{formatPrice(vehicle.excessKmRate)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle>Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{review.user}</h4>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{review.comment}</p>
                        <p className="text-xs text-muted-foreground">{review.date}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Booking Widget */}
          <div className="lg:col-span-1">
            <BookingWidget
              basePrice={vehicle.basePricePerDay}
              onBook={handleBook}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
