"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Plus, Minus } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface BookingWidgetProps {
  basePrice: number;
  currency?: string;
  onBook: (bookingData: BookingData) => void;
  className?: string;
}

interface BookingData {
  startDate: Date;
  endDate: Date;
  guests: number;
  addOns: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
}

export function BookingWidget({ basePrice, currency = "LKR", onBook, className }: BookingWidgetProps) {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [addOns, setAddOns] = useState<Array<{ name: string; price: number; quantity: number }>>([
    { name: "Child Seat", price: 2000, quantity: 0 },
    { name: "WiFi", price: 1500, quantity: 0 },
    { name: "Water Bottles", price: 500, quantity: 0 },
  ]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  const calculateTotal = () => {
    const days = startDate && endDate ? Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) : 0;
    const baseTotal = basePrice * days * guests;
    const addOnsTotal = addOns.reduce((sum, addOn) => sum + (addOn.price * addOn.quantity * days), 0);
    const tax = (baseTotal + addOnsTotal) * 0.15; // 15% tax
    const serviceFee = (baseTotal + addOnsTotal) * 0.05; // 5% service fee
    
    return {
      baseTotal,
      addOnsTotal,
      tax,
      serviceFee,
      total: baseTotal + addOnsTotal + tax + serviceFee,
    };
  };

  const updateAddOnQuantity = (index: number, quantity: number) => {
    const newAddOns = [...addOns];
    newAddOns[index].quantity = Math.max(0, quantity);
    setAddOns(newAddOns);
  };

  const handleBook = () => {
    if (!startDate || !endDate) return;
    
    onBook({
      startDate,
      endDate,
      guests,
      addOns: addOns.filter(addOn => addOn.quantity > 0),
    });
  };

  const totals = calculateTotal();

  return (
    <Card className={cn("sticky top-24", className)}>
      <CardHeader>
        <CardTitle>Book Now</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Date Selection */}
        <div className="space-y-2">
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, "PPP") : "Select start date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !endDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {endDate ? format(endDate, "PPP") : "Select end date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={setEndDate}
                disabled={(date) => date < (startDate || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Count */}
        <div className="space-y-2">
          <Label>Guests</Label>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setGuests(Math.max(1, guests - 1))}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Input
              type="number"
              value={guests}
              onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
              className="text-center"
              min="1"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setGuests(guests + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Add-ons */}
        <div className="space-y-2">
          <Label>Add-ons</Label>
          <div className="space-y-2">
            {addOns.map((addOn, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium">{addOn.name}</p>
                  <p className="text-xs text-muted-foreground">{formatPrice(addOn.price)}/day</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateAddOnQuantity(index, addOn.quantity - 1)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center text-sm">{addOn.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateAddOnQuantity(index, addOn.quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-2 pt-4 border-t">
          <div className="flex justify-between text-sm">
            <span>Base price</span>
            <span>{formatPrice(totals.baseTotal)}</span>
          </div>
          {totals.addOnsTotal > 0 && (
            <div className="flex justify-between text-sm">
              <span>Add-ons</span>
              <span>{formatPrice(totals.addOnsTotal)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span>Tax (15%)</span>
            <span>{formatPrice(totals.tax)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Service fee (5%)</span>
            <span>{formatPrice(totals.serviceFee)}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg pt-2 border-t">
            <span>Total</span>
            <span>{formatPrice(totals.total)}</span>
          </div>
        </div>

        <Button 
          className="w-full" 
          onClick={handleBook}
          disabled={!startDate || !endDate}
        >
          Book Now
        </Button>
      </CardContent>
    </Card>
  );
}
