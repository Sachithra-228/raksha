"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Camera, MapPin } from "lucide-react";
import { IPhotographer } from "@/models";

interface PhotographerCardProps {
  photographer: Partial<IPhotographer> & {
    _id: string;
    genres: string[];
    hourlyRate: number;
    dayRate: number;
    portfolio: string[];
    serviceRadiusKm: number;
    languages: string[];
    equipment: string[];
    bio: string;
  };
  className?: string;
  onViewDetails?: (photographer: any) => void;
}

export function PhotographerCard({ photographer, className, onViewDetails }: PhotographerCardProps) {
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
          src={photographer.portfolio[0] || "/placeholder-photographer.svg"}
          alt="Photographer portfolio"
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-background/80">
            Professional
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <div className="flex items-center space-x-1 bg-background/80 rounded px-2 py-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">4.9</span>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Professional Photographer</h3>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{photographer.serviceRadiusKm}km radius</span>
            </div>
            <div className="flex items-center space-x-1">
              <Camera className="h-4 w-4" />
              <span>{photographer.genres.length} genres</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium">Specializes in:</p>
            <div className="flex flex-wrap gap-1">
              {photographer.genres.slice(0, 3).map((genre, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {genre}
                </Badge>
              ))}
              {photographer.genres.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{photographer.genres.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {photographer.bio && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {photographer.bio}
            </p>
          )}

          <div className="space-y-1">
            <p className="text-sm font-medium">Languages:</p>
            <div className="flex flex-wrap gap-1">
              {photographer.languages.slice(0, 3).map((language, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {language}
                </Badge>
              ))}
              {photographer.languages.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{photographer.languages.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">From</p>
            <div className="space-y-1">
              <p className="text-lg font-bold">
                {formatPrice(photographer.hourlyRate)}
                <span className="text-sm font-normal text-muted-foreground">/hour</span>
              </p>
              <p className="text-sm text-muted-foreground">
                {formatPrice(photographer.dayRate)}/day
              </p>
            </div>
          </div>
          <Button onClick={() => onViewDetails?.(photographer)}>
            View Portfolio
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
