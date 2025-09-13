"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Clock, Users, Mountain } from "lucide-react";
import { IActivity } from "@/models";

interface ActivityCardProps {
  activity: Partial<IActivity> & {
    _id: string;
    title: string;
    category: string;
    difficulty: "Easy" | "Moderate" | "Hard" | "Extreme";
    durationHours: number;
    maxGroup: number;
    basePrice: number;
    addOns: Array<{ name: string; price: number }>;
    inclusions: string[];
    exclusions: string[];
    safetyNotes: string[];
    images: string[];
  };
  className?: string;
  onViewDetails?: (activity: any) => void;
}

export function ActivityCard({ activity, className, onViewDetails }: ActivityCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Moderate":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-orange-100 text-orange-800";
      case "Extreme":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className={`group overflow-hidden transition-all hover:shadow-lg ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={activity.images[0] || "/placeholder-activity.svg"}
          alt={activity.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-background/80">
            {activity.category}
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <Badge className={`${getDifficultyColor(activity.difficulty)} border-0`}>
            {activity.difficulty}
          </Badge>
        </div>
        <div className="absolute bottom-2 right-2">
          <div className="flex items-center space-x-1 bg-background/80 rounded px-2 py-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">4.7</span>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2">
            {activity.title}
          </h3>

          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{activity.durationHours}h</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>Max {activity.maxGroup}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mountain className="h-4 w-4" />
              <span>{activity.difficulty}</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium">Included:</p>
            <div className="flex flex-wrap gap-1">
              {activity.inclusions.slice(0, 3).map((inclusion, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {inclusion}
                </Badge>
              ))}
              {activity.inclusions.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{activity.inclusions.length - 3} more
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
            <p className="text-xl font-bold">
              {formatPrice(activity.basePrice)}
              <span className="text-sm font-normal text-muted-foreground">/person</span>
            </p>
          </div>
          <Button onClick={() => onViewDetails?.(activity)}>
            View Details
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
