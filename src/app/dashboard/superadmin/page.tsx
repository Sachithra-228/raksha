"use client";

import { useSession } from "next-auth/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Shield, 
  Settings, 
  BarChart3,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  DollarSign,
  Calendar,
  Star,
  Database,
  Server,
  Key,
  Globe,
  Activity
} from "lucide-react";

export default function SuperAdminDashboard() {
  const { data: session } = useSession();

  // Mock data - replace with real data from API
  const systemStats = {
    totalUsers: 1250,
    totalBookings: 2450,
    totalRevenue: 12500000,
    activeListings: 340,
    systemUptime: "99.9%",
    databaseSize: "2.4 GB",
    apiCalls: 45000,
    errorRate: "0.1%",
  };

  const adminUsers = [
    {
      id: "1",
      name: "John Admin",
      email: "john.admin@raksha.com",
      role: "admin",
      status: "active",
      lastLogin: "2024-01-14 10:30",
      permissions: ["user_management", "content_moderation"],
    },
    {
      id: "2",
      name: "Sarah Super",
      email: "sarah.super@raksha.com",
      role: "superadmin",
      status: "active",
      lastLogin: "2024-01-14 09:15",
      permissions: ["full_access"],
    },
  ];

  const systemAlerts = [
    {
      id: "1",
      type: "warning",
      message: "Database backup overdue",
      timestamp: "2024-01-14 08:00",
      severity: "medium",
    },
    {
      id: "2",
      type: "info",
      message: "Scheduled maintenance completed",
      timestamp: "2024-01-13 23:00",
      severity: "low",
    },
  ];

  const apiMetrics = {
    totalRequests: 45000,
    successRate: 99.9,
    averageResponseTime: 120,
    errorCount: 45,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Active</Badge>;
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800"><XCircle className="w-3 h-3 mr-1" />Inactive</Badge>;
      case "suspended":
        return <Badge className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Suspended</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge className="bg-purple-100 text-purple-800">Admin</Badge>;
      case "superadmin":
        return <Badge className="bg-red-100 text-red-800">Super Admin</Badge>;
      default:
        return <Badge variant="secondary">{role}</Badge>;
    }
  };

  const getAlertBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">High</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case "low":
        return <Badge className="bg-blue-100 text-blue-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{severity}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Super Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Full system control and administration. Manage everything from users to system infrastructure.
          </p>
        </div>

        {/* System Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{systemStats.totalUsers.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Server className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">System Uptime</p>
                  <p className="text-2xl font-bold text-gray-900">{systemStats.systemUptime}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Database className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Database Size</p>
                  <p className="text-2xl font-bold text-gray-900">{systemStats.databaseSize}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">API Calls (24h)</p>
                  <p className="text-2xl font-bold text-gray-900">{systemStats.apiCalls.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="admins">Admins</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* System Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>System Alerts</CardTitle>
                <CardDescription>
                  Recent system notifications and alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {systemAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          alert.type === "warning" ? "bg-yellow-100" : "bg-blue-100"
                        }`}>
                          {alert.type === "warning" ? (
                            <AlertTriangle className="w-5 h-5 text-yellow-600" />
                          ) : (
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium">{alert.message}</h3>
                          <p className="text-sm text-gray-600">{alert.timestamp}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getAlertBadge(alert.severity)}
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Admin Users */}
            <Card>
              <CardHeader>
                <CardTitle>Admin Users</CardTitle>
                <CardDescription>
                  Manage administrative users and their permissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {adminUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-gray-600">Last login: {user.lastLogin}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getRoleBadge(user.role)}
                        {getStatusBadge(user.status)}
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            <Key className="w-4 h-4 mr-1" />
                            Permissions
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admins" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Administrative Users</CardTitle>
                    <CardDescription>
                      Manage admin users and their system permissions
                    </CardDescription>
                  </div>
                  <Button>
                    <Users className="w-4 h-4 mr-2" />
                    Add Admin
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {adminUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.email}</p>
                          <p className="text-sm text-gray-600">Last login: {user.lastLogin}</p>
                          <div className="flex space-x-2 mt-1">
                            {user.permissions.map((permission, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {permission.replace("_", " ")}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getRoleBadge(user.role)}
                        {getStatusBadge(user.status)}
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            <Key className="w-4 h-4 mr-1" />
                            Permissions
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>System Uptime</span>
                    <span className="font-bold text-green-600">{systemStats.systemUptime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Database Size</span>
                    <span className="font-bold">{systemStats.databaseSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Error Rate</span>
                    <span className="font-bold text-green-600">{systemStats.errorRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>API Calls (24h)</span>
                    <span className="font-bold">{systemStats.apiCalls.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Total Requests</span>
                    <span className="font-bold">{apiMetrics.totalRequests.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Rate</span>
                    <span className="font-bold text-green-600">{apiMetrics.successRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Response Time</span>
                    <span className="font-bold">{apiMetrics.averageResponseTime}ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Error Count</span>
                    <span className="font-bold text-red-600">{apiMetrics.errorCount}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Security Overview</CardTitle>
                <CardDescription>
                  Monitor security events and system access
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No security alerts</p>
                  <p className="text-sm text-gray-500">System is secure and running normally</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Total Users</span>
                    <span className="font-bold">{systemStats.totalUsers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Bookings</span>
                    <span className="font-bold">{systemStats.totalBookings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Revenue</span>
                    <span className="font-bold">LKR {(systemStats.totalRevenue / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Listings</span>
                    <span className="font-bold">{systemStats.activeListings}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>System Uptime</span>
                    <span className="font-bold text-green-600">{systemStats.systemUptime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Database Performance</span>
                    <span className="font-bold text-green-600">Optimal</span>
                  </div>
                  <div className="flex justify-between">
                    <span>API Performance</span>
                    <span className="font-bold text-green-600">Good</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Error Rate</span>
                    <span className="font-bold text-green-600">{systemStats.errorRate}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>
                  Configure system-wide settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold">
                      {session?.user?.name?.charAt(0) || "S"}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium">{session?.user?.name}</h3>
                    <p className="text-sm text-gray-600">{session?.user?.email}</p>
                    <Badge className="bg-red-100 text-red-800 mt-1">Super Admin</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4">
                    <Settings className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">System Settings</div>
                      <div className="text-sm text-gray-600">Configure platform settings</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4">
                    <Database className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Database Management</div>
                      <div className="text-sm text-gray-600">Manage database operations</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4">
                    <Shield className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Security Settings</div>
                      <div className="text-sm text-gray-600">Configure security policies</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4">
                    <Globe className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="font-medium">Global Settings</div>
                      <div className="text-sm text-gray-600">Manage global configurations</div>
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
            <CardTitle>Super Admin Actions</CardTitle>
            <CardDescription>
              Critical system operations and administrative tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4">
                <Users className="w-6 h-6 mb-2" />
                <div>Manage Admins</div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <Database className="w-6 h-6 mb-2" />
                <div>Database Tools</div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <Server className="w-6 h-6 mb-2" />
                <div>System Monitor</div>
              </Button>
              <Button variant="outline" className="h-auto p-4">
                <Shield className="w-6 h-6 mb-2" />
                <div>Security Center</div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
