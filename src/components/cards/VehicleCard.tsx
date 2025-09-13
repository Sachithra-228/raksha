"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Users, Luggage } from "lucide-react";
import { IVehicle } from "@/models";

interface VehicleCardProps {
  vehicle: Partial<IVehicle> & {
    _id: string;
    make: string;
    vehicleModel: string;
    year: number;
    category: "Super Luxury SUVs" | "Luxury SUVs" | "Sedan Cars" | "Mini Coaches" | "Luxury Vans";
    seats: number;
    luggage: number;
    transmission: "Manual" | "Automatic";
    images: string[];
    basePricePerDay: number;
    pricePerKm: number;
    pricePerHour: number;
    includedKm: number;
    excessKmRate: number;
    features: string[];
  };
  className?: string;
  onViewDetails?: (vehicle: any) => void;
}

export function VehicleCard({ vehicle, className, onViewDetails }: VehicleCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className={`group overflow-hidden transition-all hover:shadow-lg ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={vehicle.images[0] || "/placeholder-vehicle.svg"}
          alt={`${vehicle.make} ${vehicle.vehicleModel}`}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-background/80">
            {vehicle.category}
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <div className="flex items-center space-x-1 bg-background/80 rounded px-2 py-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">4.8</span>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">
            {vehicle.make} {vehicle.vehicleModel}
          </h3>
          <p className="text-sm text-muted-foreground">
            {vehicle.year} • {vehicle.transmission}
          </p>

          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{vehicle.seats} seats</span>
            </div>
            <div className="flex items-center space-x-1">
              <Luggage className="h-4 w-4" />
              <span>{vehicle.luggage} bags</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {vehicle.features.slice(0, 3).map((feature, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {feature}
              </Badge>
            ))}
            {vehicle.features.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{vehicle.features.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">From</p>
            <p className="text-xl font-bold">
              {formatPrice(vehicle.basePricePerDay)}
              <span className="text-sm font-normal text-muted-foreground">/day</span>
            </p>
          </div>
          <Button onClick={() => onViewDetails?.(vehicle)}>
            View Details
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
