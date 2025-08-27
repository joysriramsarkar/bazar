"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  Truck, 
  Shield, 
  RotateCcw,
  CreditCard,
  Banknote,
  ArrowLeft
} from "lucide-react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "স্মার্টফোন এক্স",
      price: "₹২৫,৯৯৯",
      originalPrice: "₹৩৫,৯৯৯",
      quantity: 1,
      image: "/api/placeholder/100/100",
      inStock: true
    },
    {
      id: 2,
      name: "ওয়্যারলেস ইয়ারফোন",
      price: "₹২,৯৯৯",
      originalPrice: "₹৪,৯৯৯",
      quantity: 2,
      image: "/api/placeholder/100/100",
      inStock: true
    },
    {
      id: 3,
      name: "স্মার্ট ওয়াচ",
      price: "₹৮,৯৯৯",
      originalPrice: "₹১২,৯৯৯",
      quantity: 1,
      image: "/api/placeholder/100/100",
      inStock: true
    }
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("cash_on_delivery");

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => {
    return sum + (parseInt(item.price.replace(/[^\d]/g, "")) * item.quantity);
  }, 0);

  const discount = cartItems.reduce((sum, item) => {
    const originalPrice = parseInt(item.originalPrice.replace(/[^\d]/g, ""));
    const currentPrice = parseInt(item.price.replace(/[^\d]/g, ""));
    return sum + ((originalPrice - currentPrice) * item.quantity);
  }, 0);

  const deliveryFee = subtotal > 5000 ? 0 : 50;
  const total = subtotal + deliveryFee;

  const applyPromoCode = () => {
    // Promo code logic would go here
    alert("প্রমো কোড প্রয়োগ করা হয়েছে!");
  };

  const proceedToCheckout = () => {
    alert("চেকআউট প্রক্রিয়া শুরু হচ্ছে...");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-orange-500 text-white">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-bold">বাজার</div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                  অ্যাকাউন্ট
                </Button>
                <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                  পছন্দ
                </Button>
                <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600 relative">
                  কার্ট
                  <Badge className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs">
                    0
                  </Badge>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <ShoppingCart className="h-24 w-24 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">আপনার কার্ট খালি</h1>
            <p className="text-gray-600 mb-6">আপনার কার্টে কোন পণ্য নেই</p>
            <Button className="bg-orange-500 hover:bg-orange-600">
              <ArrowLeft className="h-4 w-4 mr-2" />
              কেনাকাটা চালিয়ে যান
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-orange-500 text-white">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold">বাজার</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                অ্যাকাউন্ট
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                পছন্দ
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600 relative">
                কার্ট
                <Badge className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                </Badge>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <a href="/" className="text-orange-500 hover:text-orange-600">হোম</a>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700">কার্ট</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">আপনার কার্ট</h1>
            
            {cartItems.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-gray-400 text-xs">ছবি</div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {item.price}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          {item.originalPrice}
                        </span>
                        <Badge className="bg-red-500 text-white text-xs">
                          {Math.round(
                            ((parseInt(item.originalPrice.replace(/[^\d]/g, "")) -
                              parseInt(item.price.replace(/[^\d]/g, ""))) /
                              parseInt(item.originalPrice.replace(/[^\d]/g, ""))) *
                              100
                          )}% ছাড়
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-3 py-1 text-center min-w-12">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          মুছুন
                        </Button>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        ₹{(parseInt(item.price.replace(/[^\d]/g, "")) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Promo Code */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">প্রমো কোড</h3>
                <div className="flex space-x-2">
                  <Input
                    placeholder="প্রমো কোড লিখুন..."
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={applyPromoCode} className="bg-orange-500 hover:bg-orange-600">
                    প্রয়োগ করুন
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">অর্ডার সারাংশ</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">সাবটোটাল ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} টি পণ্য)</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between text-green-600">
                    <span>ছাড়</span>
                    <span>- ₹{discount.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">ডেলিভারি ফি</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? "ফ্রি" : `₹${deliveryFee}`}
                    </span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>মোট</span>
                    <span className="text-orange-500">₹{total.toLocaleString()}</span>
                  </div>
                  
                  {deliveryFee === 0 && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="text-sm text-green-700">
                        🎉 অভিনন্দন! আপনি ফ্রি ডেলিভারি পেয়েছেন!
                      </p>
                    </div>
                  )}
                </div>

                {/* Payment Method */}
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">পেমেন্ট পদ্ধতি</h4>
                  <Select value={selectedPayment} onValueChange={setSelectedPayment}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash_on_delivery">
                        <div className="flex items-center">
                          <Banknote className="h-4 w-4 mr-2" />
                          ক্যাশ অন ডেলিভারি
                        </div>
                      </SelectItem>
                      <SelectItem value="online_payment">
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 mr-2" />
                          অনলাইন পেমেন্ট
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  className="w-full mt-6 bg-orange-500 hover:bg-orange-600 py-3"
                  onClick={proceedToCheckout}
                >
                  চেকআউট করুন
                </Button>

                {/* Delivery Info */}
                <div className="mt-6 space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Truck className="h-4 w-4" />
                    <span>ফ্রি ডেলিভারি ২-৩ কার্যদিবসের মধ্যে</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4" />
                    <span>৭ দিনের রিপ্লেসমেন্ট গ্যারান্টি</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <RotateCcw className="h-4 w-4" />
                    <span>৩০ দিনের রিটার্ন পলিসি</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommended Products */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">আপনার জন্য প্রস্তাবিত</h3>
                <div className="space-y-3">
                  {[
                    { name: "ল্যাপটপ প্রো", price: "₹৬৫,৯৯৯", rating: 4.7 },
                    { name: "ব্লুটুথ স্পিকার", price: "₹১,৯৯৯", rating: 4.3 },
                    { name: "পাওয়ার ব্যাংক", price: "₹১,২৯৯", rating: 4.5 }
                  ].map((product, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
                        <div className="text-gray-400 text-xs">ছবি</div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{product.name}</h4>
                        <p className="text-orange-500 font-semibold text-sm">{product.price}</p>
                      </div>
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                        যোগ করুন
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}