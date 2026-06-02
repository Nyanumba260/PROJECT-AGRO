import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Package, ShoppingCart, BarChart3, TrendingUp } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">Access denied. Admin only.</p>
          <Button className="bg-green-600 hover:bg-green-700">
            <a href="/">Go Home</a>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-green-100">Manage platform, users, products, and orders</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-6 bg-white border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Users</p>
                  <p className="text-3xl font-bold text-green-600">1,234</p>
                </div>
                <Users className="w-12 h-12 text-green-200" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-6 bg-white border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Products</p>
                  <p className="text-3xl font-bold text-green-600">5,678</p>
                </div>
                <Package className="w-12 h-12 text-green-200" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-6 bg-white border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Orders</p>
                  <p className="text-3xl font-bold text-green-600">3,456</p>
                </div>
                <ShoppingCart className="w-12 h-12 text-green-200" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="p-6 bg-white border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Revenue (KES)</p>
                  <p className="text-3xl font-bold text-green-600">2.5M</p>
                </div>
                <TrendingUp className="w-12 h-12 text-green-200" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Tabs */}
        <Card className="bg-white border-green-200">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-50 border-b border-gray-200">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Statistics</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Active Buyers</p>
                      <p className="text-2xl font-bold text-blue-600">892</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Active Farmers</p>
                      <p className="text-2xl font-bold text-green-600">342</p>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Pending Orders</p>
                      <p className="text-2xl font-bold text-yellow-600">45</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Shipped Orders</p>
                      <p className="text-2xl font-bold text-purple-600">234</p>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Flagged Products</p>
                      <p className="text-2xl font-bold text-red-600">12</p>
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Avg Order Value</p>
                      <p className="text-2xl font-bold text-indigo-600">KES 2.4K</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <p className="text-gray-700">New order placed by John Doe</p>
                      <span className="text-xs text-gray-500 ml-auto">2 min ago</span>
                    </div>
                    <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <p className="text-gray-700">New farmer registered: Jane Smith</p>
                      <span className="text-xs text-gray-500 ml-auto">15 min ago</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                      <p className="text-gray-700">Product review flagged for moderation</p>
                      <span className="text-xs text-gray-500 ml-auto">1 hour ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="users" className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Name</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Email</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Role</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Status</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-900">User {i}</td>
                        <td className="px-4 py-3 text-gray-700">user{i}@example.com</td>
                        <td className="px-4 py-3">
                          <Badge className={i % 2 === 0 ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}>
                            {i % 2 === 0 ? "Buyer" : "Farmer"}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Button size="sm" variant="outline">View</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="products" className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Product</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Farmer</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Price</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Rating</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Status</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-900">Product {i}</td>
                        <td className="px-4 py-3 text-gray-700">Farmer {i}</td>
                        <td className="px-4 py-3 text-gray-900">KES {500 + i * 100}</td>
                        <td className="px-4 py-3">⭐ {(4 + Math.random()).toFixed(1)}</td>
                        <td className="px-4 py-3">
                          <Badge className="bg-green-100 text-green-800">Approved</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Button size="sm" variant="outline">Edit</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="orders" className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Order #</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Buyer</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Total</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Status</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Date</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-gray-900">ORD-{1000 + i}</td>
                        <td className="px-4 py-3 text-gray-700">Buyer {i}</td>
                        <td className="px-4 py-3 text-gray-900">KES {2000 + i * 500}</td>
                        <td className="px-4 py-3">
                          <Badge className={i % 3 === 0 ? "bg-yellow-100 text-yellow-800" : i % 3 === 1 ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}>
                            {i % 3 === 0 ? "Pending" : i % 3 === 1 ? "Shipped" : "Delivered"}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-gray-700">2024-06-{String(i).padStart(2, "0")}</td>
                        <td className="px-4 py-3">
                          <Button size="sm" variant="outline">Manage</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
