"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar, Users } from "lucide-react";
import { ITourPackage } from "@/models";

interface TourCardProps {
  tour: Partial<ITourPackage> & {
    _id: string;
    title: string;
    nights: number;
    cities: string[];
    hotelTier: "standard" | "comfort" | "premium" | "luxury";
    basePricePerPerson: number;
    inclusions: string[];
    exclusions: string[];
    images: string[];
    description: string;
    itinerary: Array<{
      day: number;
      city: string;
      activities: string[];
      accommodation?: string;
    }>;
  };
  className?: string;
  onViewDetails?: (tour: any) => void;
}

export function TourCard({ tour, className, onViewDetails }: TourCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "standard":
        return "bg-gray-100 text-gray-800";
      case "comfort":
        return "bg-blue-100 text-blue-800";
      case "premium":
        return "bg-purple-100 text-purple-800";
      case "luxury":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className={`group overflow-hidden transition-all hover:shadow-lg ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={tour.images[0] || "/placeholder-tour.svg"}
          alt={tour.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <Badge className={`${getTierColor(tour.hotelTier)} border-0`}>
            {tour.hotelTier.charAt(0).toUpperCase() + tour.hotelTier.slice(1)}
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <div className="flex items-center space-x-1 bg-background/80 rounded px-2 py-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">4.6</span>
          </div>
        </div>
        <div className="absolute bottom-2 left-2">
          <Badge variant="secondary" className="bg-background/80">
            {tour.nights} nights
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2">
            {tour.title}
          </h3>

          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{tour.nights} days</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{tour.cities.length} cities</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>Group tour</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium">Cities:</p>
            <div className="flex flex-wrap gap-1">
              {tour.cities.slice(0, 3).map((city, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {city}
                </Badge>
              ))}
              {tour.cities.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{tour.cities.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium">Includes:</p>
            <div className="flex flex-wrap gap-1">
              {tour.inclusions.slice(0, 3).map((inclusion, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {inclusion}
                </Badge>
              ))}
              {tour.inclusions.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{tour.inclusions.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {tour.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {tour.description}
            </p>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">From</p>
            <p className="text-xl font-bold">
              {formatPrice(tour.basePricePerPerson)}
              <span className="text-sm font-normal text-muted-foreground">/person</span>
            </p>
          </div>
          <Button onClick={() => onViewDetails?.(tour)}>
            View Details
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
