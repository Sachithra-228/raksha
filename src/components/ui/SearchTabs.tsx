"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Car, Mountain, Camera, MapPin } from "lucide-react";

interface SearchTabsProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

const searchOptions = [
  {
    value: "cars",
    label: "Cars",
    icon: Car,
    description: "Chauffeured vehicles",
  },
  {
    value: "activities",
    label: "Activities",
    icon: Mountain,
    description: "Adventure experiences",
  },
  {
    value: "photographers",
    label: "Photographers",
    icon: Camera,
    description: "Professional photography",
  },
  {
    value: "tours",
    label: "Tours",
    icon: MapPin,
    description: "Curated itineraries",
  },
];

export function SearchTabs({ value, onValueChange, className }: SearchTabsProps) {
  return (
    <Tabs value={value} onValueChange={onValueChange} className={className}>
      <TabsList className="grid w-full grid-cols-4">
        {searchOptions.map((option) => (
          <TabsTrigger
            key={option.value}
            value={option.value}
            className="flex flex-col items-center space-y-1 p-4 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <option.icon className="h-5 w-5" />
            <span className="text-sm font-medium">{option.label}</span>
            <span className="text-xs opacity-70">{option.description}</span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
