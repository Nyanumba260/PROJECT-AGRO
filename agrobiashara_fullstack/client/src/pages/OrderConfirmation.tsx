import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Package, Truck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function OrderConfirmation() {
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setOrderNumber(params.get("orderNumber") || "");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="p-8 border-green-200 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mb-6"
          >
            <CheckCircle2 className="w-20 h-20 text-green-600 mx-auto" />
          </motion.div>

          <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-xl text-gray-600 mb-8">Thank you for your order</p>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">Order Number</p>
            <p className="text-3xl font-bold text-green-600 font-mono">{orderNumber}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-blue-50 p-4 rounded-lg"
            >
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-900">Order Received</p>
              <p className="text-sm text-gray-600">We have received your order</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-yellow-50 p-4 rounded-lg"
            >
              <Package className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-900">Processing</p>
              <p className="text-sm text-gray-600">Your order is being prepared</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-green-50 p-4 rounded-lg"
            >
              <Truck className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-900">On the Way</p>
              <p className="text-sm text-gray-600">Soon to be delivered</p>
            </motion.div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
            <h3 className="font-bold text-gray-900 mb-4">What Happens Next?</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="font-bold text-green-600">1.</span>
                <span>We will confirm your order and prepare your items</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600">2.</span>
                <span>You will receive a confirmation email with tracking details</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600">3.</span>
                <span>Your order will be shipped to the delivery address provided</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600">4.</span>
                <span>You can track your order status in your account</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                Continue Shopping
              </Button>
            </Link>
            <Link href="/orders">
              <Button className="bg-green-600 hover:bg-green-700">
                View My Orders
              </Button>
            </Link>
          </div>

          <p className="text-sm text-gray-600 mt-8">
            A confirmation email has been sent to your registered email address
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
