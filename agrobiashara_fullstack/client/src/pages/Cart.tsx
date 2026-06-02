import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Plus, Minus, ArrowLeft, Truck } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Cart() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [cart, setCart] = useState<any[]>([]);
  const [deliveryLocation, setDeliveryLocation] = useState("Nairobi");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const { data: deliveryCharges } = trpc.delivery.getCharges.useQuery();
  const createOrderMutation = trpc.orders.create.useMutation();

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const saveCart = (newCart: any[]) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
    } else {
      saveCart(cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const removeItem = (productId: number) => {
    saveCart(cart.filter(item => item.id !== productId));
  };

  const currentDeliveryCharge = deliveryCharges?.find(
    d => d.location === deliveryLocation
  );

  const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
  const deliveryCharge = currentDeliveryCharge ? parseFloat(currentDeliveryCharge.charge.toString()) : 0;
  const total = subtotal + deliveryCharge;

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to checkout");
      return;
    }

    if (!deliveryAddress.trim()) {
      toast.error("Please enter a delivery address");
      return;
    }

    setIsCheckingOut(true);
    try {
      const result = await createOrderMutation.mutateAsync({
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
        deliveryLocation,
        deliveryAddress,
        notes,
      });

      toast.success(`Order placed! Order #${result.orderNumber}`);
      saveCart([]);
      navigate("/orders");
    } catch (error: any) {
      toast.error(error.message || "Failed to place order");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Button
            variant="outline"
            onClick={() => navigate("/products")}
            className="mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>

          <div className="text-center py-20">
            <Truck className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => navigate("/products")}
            >
              Shop Now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">Shopping Cart</h1>
          <p className="text-green-100">Review your items and proceed to checkout</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-green-50 border-b border-green-200">
                      <th className="px-4 py-3 text-left font-semibold text-green-900">Product</th>
                      <th className="px-4 py-3 text-center font-semibold text-green-900">Price</th>
                      <th className="px-4 py-3 text-center font-semibold text-green-900">Quantity</th>
                      <th className="px-4 py-3 text-right font-semibold text-green-900">Total</th>
                      <th className="px-4 py-3 text-center font-semibold text-green-900">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b border-gray-200 hover:bg-gray-50"
                      >
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-semibold text-gray-900">{item.name}</p>
                            <p className="text-sm text-gray-600">{item.unit}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center text-gray-900">
                          KES {item.price}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-16 text-center"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right font-semibold text-gray-900">
                          KES {(parseFloat(item.price) * item.quantity).toFixed(2)}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => navigate("/products")}
              className="mt-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </div>

          {/* Order Summary & Checkout */}
          <div>
            <Card className="p-6 border-green-200 sticky top-20">
              <h2 className="text-2xl font-bold text-green-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>KES {subtotal.toFixed(2)}</span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Delivery Location
                  </label>
                  <Select value={deliveryLocation} onValueChange={setDeliveryLocation}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {deliveryCharges?.map(charge => (
                        <SelectItem key={charge.location} value={charge.location}>
                          {charge.location} - KES {charge.charge}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-between text-gray-700 font-semibold">
                  <span>Delivery Charge</span>
                  <span>KES {deliveryCharge.toFixed(2)}</span>
                </div>

                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-green-600">
                  <span>Total</span>
                  <span>KES {total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Delivery Address *
                  </label>
                  <Textarea
                    placeholder="Enter your delivery address"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Special Notes
                  </label>
                  <Textarea
                    placeholder="Any special instructions for delivery?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="resize-none"
                  />
                </div>
              </div>

              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
                onClick={handleCheckout}
                disabled={isCheckingOut || !isAuthenticated}
              >
                {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
              </Button>

              {!isAuthenticated && (
                <p className="text-sm text-red-600 mt-2">Please login to checkout</p>
              )}
            </Card>

            {/* Delivery Info */}
            <Card className="p-6 border-green-200 mt-6">
              <h3 className="font-semibold text-green-900 mb-4">Delivery Information</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>📦 <strong>Fast Delivery:</strong> 24-48 hours to most locations</p>
                <p>🗺️ <strong>Wide Coverage:</strong> Over 50 locations across Kenya</p>
                <p>✅ <strong>Quality Assured:</strong> Fresh produce guaranteed</p>
                <p>💰 <strong>Transparent Pricing:</strong> No hidden charges</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
