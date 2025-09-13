"use client";

import { useSession } from "next-auth/react";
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
  Plus,
  Settings, 
  DollarSign,
  Users,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Eye
} from "lucide-react";
import Link from "next/link";

export default function ProviderDashboard() {
  const { data: session } = useSession();

  // Mock data - replace with real data from API
  const recentBookings = [
    {
      id: "1",
      type: "vehicle",
      title: "Toyota Land Cruiser",
      customer: "John Doe",
      date: "2024-01-15",
      status: "confirmed",
      amount: 45000,
    },
    {
      id: "2", 
      type: "activity",
      title: "Sigiriya Rock Climbing",
      customer: "Jane Smith",
      date: "2024-01-20",
      status: "pending",
      amount: 15000,
    },
  ];

  const myListings = [
    {
      id: "1",
      type: "vehicle",
      title: "Toyota Land Cruiser",
      status: "active",
      bookings: 12,
      rating: 4.8,
      image: "/images/vehicles/car1.jpg",
    },
    {
      id: "2",
      type: "activity",
      title: "Sigiriya Rock Climbing",
      status: "active",
      bookings: 8,
      rating: 4.9,
      image: "/images/activities/activity1.jpg",
    },
    {
      id: "3",
      type: "photographer",
      title: "Wedding Photography Package",
      status: "inactive",
      bookings: 5,
      rating: 4.7,
      image: "/images/photographers/photographer1.jpg",
    },
  ];

  const earnings = {
    thisMonth: 125000,
    lastMonth: 98000,
    totalEarnings: 450000,
    pendingPayouts: 25000,
  };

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
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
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
            Provider Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your listings, bookings, and grow your business with Raksha.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">LKR {earnings.thisMonth.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{recentBookings.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Listings</p>
                  <p className="text-2xl font-bold text-gray-900">{myListings.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                  <p className="text-2xl font-bold text-gray-900">4.8</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="listings">My Listings</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>
                  Latest bookings for your services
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
                          <p className="text-sm text-gray-600">Customer: {booking.customer}</p>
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

            {/* My Listings Preview */}
            <Card>
              <CardHeader>
                <CardTitle>My Listings</CardTitle>
                <CardDescription>
                  Your active and inactive service listings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myListings.slice(0, 3).map((listing) => (
                    <div key={listing.id} className="border rounded-lg overflow-hidden">
                      <div className="aspect-video bg-gray-200 relative">
                        <img 
                          src={listing.image} 
                          alt={listing.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          {getStatusBadge(listing.status)}
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          {getTypeIcon(listing.type)}
                          <h3 className="font-medium">{listing.title}</h3>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                          <span>{listing.bookings} bookings</span>
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 mr-1" />
                            {listing.rating}
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Manage Listing
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Button variant="outline">
                    View All Listings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="listings" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Listings</CardTitle>
                    <CardDescription>
                      Manage your service listings
                    </CardDescription>
                  </div>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Listing
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myListings.map((listing) => (
                    <div key={listing.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                          <img 
                            src={listing.image} 
                            alt={listing.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(listing.type)}
                            <h3 className="font-medium">{listing.title}</h3>
                          </div>
                          <p className="text-sm text-gray-600">{listing.bookings} bookings • Rating: {listing.rating}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getStatusBadge(listing.status)}
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Bookings</CardTitle>
                <CardDescription>
                  Manage bookings for your services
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
                          <p className="text-sm text-gray-600">Customer: {booking.customer}</p>
                          <p className="text-sm text-gray-600">{booking.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getStatusBadge(booking.status)}
                        <span className="font-medium">LKR {booking.amount.toLocaleString()}</span>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          {booking.status === "pending" && (
                            <Button size="sm">
                              Accept
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="earnings" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Earnings Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>This Month</span>
                    <span className="font-bold">LKR {earnings.thisMonth.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Month</span>
                    <span className="font-bold">LKR {earnings.lastMonth.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Earnings</span>
                    <span className="font-bold">LKR {earnings.totalEarnings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending Payouts</span>
                    <span className="font-bold text-orange-600">LKR {earnings.pendingPayouts.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <p className="text-2xl font-bold text-green-600">+27%</p>
                    <p className="text-gray-600">Growth this month</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Provider Profile</CardTitle>
                <CardDescription>
                  Manage your provider account and business information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold">
                      {session?.user?.name?.charAt(0) || "P"}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium">{session?.user?.name}</h3>
                    <p className="text-sm text-gray-600">{session?.user?.email}</p>
                    <Badge variant="secondary" className="mt-1">Provider</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4">
                    <Settings className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Business Settings</div>
                      <div className="text-sm text-gray-600">Update business info</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Payment Settings</div>
                      <div className="text-sm text-gray-600">Manage payouts</div>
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
              Manage your business and grow your presence
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4">
                <Plus className="w-6 h-6 mb-2" />
                <div>Add New Listing</div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <Calendar className="w-6 h-6 mb-2" />
                <div>View Calendar</div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <Users className="w-6 h-6 mb-2" />
                <div>Customer Reviews</div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <TrendingUp className="w-6 h-6 mb-2" />
                <div>Analytics</div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
