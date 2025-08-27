"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Search, User, Menu, Heart, Star } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const categories = [
    "ইলেকট্রনিক্স", "পোশাক", "ঘরের সামগ্রী", "বই", "খেলনা", 
    "স্বাস্থ্যসেবা", "সৌন্দর্য", "ক্রীড়া", "গাড়ির যন্ত্রাংশ", "খাদ্য"
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "স্মার্টফোন এক্স",
      price: "₹২৫,৯৯৯",
      originalPrice: "₹৩৫,৯৯৯",
      rating: 4.5,
      image: "/api/placeholder/200/200"
    },
    {
      id: 2,
      name: "ল্যাপটপ প্রো",
      price: "₹৬৫,৯৯৯",
      originalPrice: "₹৮৫,৯৯৯",
      rating: 4.7,
      image: "/api/placeholder/200/200"
    },
    {
      id: 3,
      name: "ওয়্যারলেস ইয়ারফোন",
      price: "₹২,৯৯৯",
      originalPrice: "₹৪,৯৯৯",
      rating: 4.3,
      image: "/api/placeholder/200/200"
    },
    {
      id: 4,
      name: "স্মার্ট ওয়াচ",
      price: "₹৮,৯৯৯",
      originalPrice: "₹১২,৯৯৯",
      rating: 4.6,
      image: "/api/placeholder/200/200"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-orange-500 text-white">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold">বাজার</div>
              <div className="hidden md:flex items-center space-x-1">
                <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                  <Menu className="h-4 w-4 mr-2" />
                  সব বিভাগ
                </Button>
              </div>
            </div>
            
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="বাজারে খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-12 text-gray-900"
                />
                <Button className="absolute right-0 top-0 h-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-l-none">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                <User className="h-4 w-4 mr-2" />
                অ্যাকাউন্ট
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                <Heart className="h-4 w-4 mr-2" />
                পছন্দ
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600 relative">
                <ShoppingCart className="h-4 w-4 mr-2" />
                কার্ট
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <section className="bg-white py-4 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                className="text-gray-700 hover:text-orange-500 hover:bg-orange-50"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-400 to-yellow-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            বিশাল ছাড়ে কেনাকাটা করুন
          </h1>
          <p className="text-xl text-white mb-6">
            সেরা পণ্য, সেরা দাম, সেরা সেবা
          </p>
          <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100">
            এখনই কিনুন
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">ফিচার্ড পণ্য</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-gray-400 text-sm">পণ্যের ছবি</div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "fill-current" : ""
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      {product.rating}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">
                      {product.price}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {product.originalPrice}
                    </span>
                    <Badge className="bg-red-500 text-white text-xs">
                      {Math.round(
                        ((parseInt(product.originalPrice.replace(/[^\d]/g, "")) -
                          parseInt(product.price.replace(/[^\d]/g, ""))) /
                          parseInt(product.originalPrice.replace(/[^\d]/g, ""))) *
                          100
                      )}% ছাড়
                    </Badge>
                  </div>
                  <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600"
                    onClick={() => setCartCount(prev => prev + 1)}
                  >
                    কার্টে যোগ করুন
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">বিভাগ অনুযায়ী কেনাকাটা</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.slice(0, 10).map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <div className="text-orange-500 text-2xl">
                      {index === 0 ? "📱" : 
                       index === 1 ? "👕" : 
                       index === 2 ? "🏠" : 
                       index === 3 ? "📚" : 
                       index === 4 ? "🎮" : "📦"}
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900">{category}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">আমাদের সম্পর্কে</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">আমাদের কাহিনী</a></li>
                <li><a href="#" className="hover:text-white">ক্যারিয়ার</a></li>
                <li><a href="#" className="hover:text-white">প্রেস রিলিজ</a></li>
                <li><a href="#" className="hover:text-white">ব্লগ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">সাহায্য</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">পেমেন্ট</a></li>
                <li><a href="#" className="hover:text-white">শিপিং</a></li>
                <li><a href="#" className="hover:text-white">রিটার্ন পলিসি</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">নীতি</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">গোপনীয়তা নীতি</a></li>
                <li><a href="#" className="hover:text-white">শর্তাবলী</a></li>
                <li><a href="#" className="hover:text-white">কুকি নীতি</a></li>
                <li><a href="#" className="hover:text-white">আইনি তথ্য</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">যোগাযোগ</h3>
              <ul className="space-y-2 text-gray-300">
                <li>ফোন: ৯১৮৮৮৯৯৯৯৯৯</li>
                <li>ইমেইল: info@bazar.com</li>
                <li>ঠিকানা: কলকাতা, পশ্চিমবঙ্গ, ভারত</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; ২০২৪ বাজার. সর্বস্বত্ব সংরক্ষিত.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}