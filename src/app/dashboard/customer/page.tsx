"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  Car, 
  Camera, 
  Mountain, 
  MapPin, 
  Heart, 
  Settings, 
  CreditCard,
  Star,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";
import Link from "next/link";

export default function CustomerDashboard() {
  const { user } = useAuth();

  // Mock data - replace with real data from API
  const upcomingBookings = [
    {
      id: "1",
      type: "vehicle",
      title: "Toyota Land Cruiser",
      date: "2024-01-15",
      status: "confirmed",
      amount: 45000,
    },
    {
      id: "2", 
      type: "activity",
      title: "Sigiriya Rock Climbing",
      date: "2024-01-20",
      status: "pending",
      amount: 15000,
    },
  ];

  const recentBookings = [
    {
      id: "3",
      type: "photographer",
      title: "Wedding Photography Package",
      date: "2024-01-10",
      status: "completed",
      amount: 25000,
    },
  ];

  const favorites = [
    {
      id: "1",
      type: "vehicle",
      title: "Mercedes E-Class",
      image: "/images/vehicles/car3front.jpg",
    },
    {
      id: "2",
      type: "tour",
      title: "Cultural Triangle Tour",
      image: "/images/tours/tours1.jpg",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Confirmed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "vehicle":
        return <Car className="w-4 h-4" />;
      case "activity":
        return <Mountain className="w-4 h-4" />;
      case "photographer":
        return <Camera className="w-4 h-4" />;
      case "tour":
        return <MapPin className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your bookings, explore new experiences, and plan your perfect Sri Lankan adventure.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Upcoming Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{upcomingBookings.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Heart className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Favorites</p>
                  <p className="text-2xl font-bold text-gray-900">{favorites.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{recentBookings.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Reviews Given</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-6">
            {/* Upcoming Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Bookings</CardTitle>
                <CardDescription>
                  Your confirmed and pending bookings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getTypeIcon(booking.type)}
                        <div>
                          <h3 className="font-medium">{booking.title}</h3>
                          <p className="text-sm text-gray-600">{booking.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getStatusBadge(booking.status)}
                        <span className="font-medium">LKR {booking.amount.toLocaleString()}</span>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>
                  Your completed and past bookings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getTypeIcon(booking.type)}
                        <div>
                          <h3 className="font-medium">{booking.title}</h3>
                          <p className="text-sm text-gray-600">{booking.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getStatusBadge(booking.status)}
                        <span className="font-medium">LKR {booking.amount.toLocaleString()}</span>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="favorites" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Favorites</CardTitle>
                <CardDescription>
                  Services you&apos;ve saved for later
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((item) => (
                    <div key={item.id} className="border rounded-lg overflow-hidden">
                      <div className="aspect-video bg-gray-200 relative">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          {getTypeIcon(item.type)}
                          <h3 className="font-medium">{item.title}</h3>
                        </div>
                        <Button size="sm" className="w-full">
                          Book Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Reviews</CardTitle>
                <CardDescription>
                  Reviews you&apos;ve written for services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No reviews yet</p>
                  <p className="text-sm text-gray-500">Complete a booking to leave your first review</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>
                  Manage your account information and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold">
                      {user?.name?.charAt(0) || "U"}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium">{user?.name}</h3>
                    <p className="text-sm text-gray-600">{user?.email}</p>
                    <Badge variant="secondary" className="mt-1">Customer</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4">
                    <Settings className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Account Settings</div>
                      <div className="text-sm text-gray-600">Update your profile</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4">
                    <CreditCard className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Payment Methods</div>
                      <div className="text-sm text-gray-600">Manage payment options</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Explore our services and plan your next adventure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/cars">
                <Button variant="outline" className="w-full h-auto p-4">
                  <Car className="w-6 h-6 mb-2" />
                  <div>Book a Car</div>
                </Button>
              </Link>
              <Link href="/activities">
                <Button variant="outline" className="w-full h-auto p-4">
                  <Mountain className="w-6 h-6 mb-2" />
                  <div>Find Activities</div>
                </Button>
              </Link>
              <Link href="/photographers">
                <Button variant="outline" className="w-full h-auto p-4">
                  <Camera className="w-6 h-6 mb-2" />
                  <div>Hire Photographer</div>
                </Button>
              </Link>
              <Link href="/tours">
                <Button variant="outline" className="w-full h-auto p-4">
                  <MapPin className="w-6 h-6 mb-2" />
                  <div>Book Tours</div>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
