"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Search, Filter, Star, Heart } from "lucide-react";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("সব");
  const [sortBy, setSortBy] = useState("জনপ্রিয়");
  const [priceRange, setPriceRange] = useState("সব");
  const [cartCount, setCartCount] = useState(0);

  const categories = [
    "সব", "ইলেকট্রনিক্স", "পোশাক", "ঘরের সামগ্রী", "বই", "খেলনা", 
    "স্বাস্থ্যসেবা", "সৌন্দর্য", "ক্রীড়া", "গাড়ির যন্ত্রাংশ", "খাদ্য"
  ];

  const sortOptions = [
    "জনপ্রিয়", "নতুন", "দাম কম থেকে বেশি", "দাম বেশি থেকে কম", "রেটিং উচ্চ"
  ];

  const priceRanges = [
    "সব", "₹০ - ₹১,০০০", "₹১,০০০ - ₹৫,০০০", "₹৫,০০০ - ₹১০,০০০", "₹১০,০০০+"
  ];

  const products = [
    {
      id: 1,
      name: "স্মার্টফোন এক্স",
      category: "ইলেকট্রনিক্স",
      price: "₹২৫,৯৯৯",
      originalPrice: "₹৩৫,৯৯৯",
      rating: 4.5,
      reviews: 1234,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 2,
      name: "ল্যাপটপ প্রো",
      category: "ইলেকট্রনিক্স",
      price: "₹৬৫,৯৯৯",
      originalPrice: "₹৮৫,৯৯৯",
      rating: 4.7,
      reviews: 856,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 3,
      name: "ওয়্যারলেস ইয়ারফোন",
      category: "ইলেকট্রনিক্স",
      price: "₹২,৯৯৯",
      originalPrice: "₹৪,৯৯৯",
      rating: 4.3,
      reviews: 2341,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 4,
      name: "স্মার্ট ওয়াচ",
      category: "ইলেকট্রনিক্স",
      price: "₹৮,৯৯৯",
      originalPrice: "₹১২,৯৯৯",
      rating: 4.6,
      reviews: 567,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 5,
      name: "ক্যাজুয়াল শার্ট",
      category: "পোশাক",
      price: "₹৮৯৯",
      originalPrice: "₹১,২৯৯",
      rating: 4.2,
      reviews: 432,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 6,
      name: "জিন্স প্যান্ট",
      category: "পোশাক",
      price: "₹১,৫৯৯",
      originalPrice: "₹২,১৯৯",
      rating: 4.4,
      reviews: 789,
      image: "/api/placeholder/200/200",
      inStock: false
    },
    {
      id: 7,
      name: "কিচেন সেট",
      category: "ঘরের সামগ্রী",
      price: "₹৩,৪৯৯",
      originalPrice: "₹৪,৯৯৯",
      rating: 4.1,
      reviews: 234,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 8,
      name: "বেডশিট",
      category: "ঘরের সামগ্রী",
      price: "₹১,২৯৯",
      originalPrice: "₹১,৮৯৯",
      rating: 4.5,
      reviews: 567,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 9,
      name: "বাংলা উপন্যাস",
      category: "বই",
      price: "₹২৯৯",
      originalPrice: "₹৩৯৯",
      rating: 4.8,
      reviews: 123,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 10,
      name: "শিক্ষামূলক বই",
      category: "বই",
      price: "₹৪৯৯",
      originalPrice: "₹৬৯৯",
      rating: 4.6,
      reviews: 345,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 11,
      name: "রিমোট কন্ট্রোল কার",
      category: "খেলনা",
      price: "₹১,৯৯৯",
      originalPrice: "₹২,৯৯৯",
      rating: 4.3,
      reviews: 678,
      image: "/api/placeholder/200/200",
      inStock: true
    },
    {
      id: 12,
      name: "পাজল গেম",
      category: "খেলনা",
      price: "₹৫৯৯",
      originalPrice: "₹৮৯৯",
      rating: 4.4,
      reviews: 234,
      image: "/api/placeholder/200/200",
      inStock: true
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "সব" || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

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
                অ্যাকাউন্ট
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
                পছন্দ
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600 relative">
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

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <a href="/" className="text-orange-500 hover:text-orange-600">হোম</a>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700">পণ্যসমূহ</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">ফিল্টার</h3>
                <Filter className="h-4 w-4" />
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">বিভাগ</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">দামের সীমা</h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range} className="flex items-center">
                      <input
                        type="radio"
                        name="priceRange"
                        value={range}
                        checked={priceRange === range}
                        onChange={(e) => setPriceRange(e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">রেটিং</h4>
                <div className="space-y-2">
                  {[4, 3, 2].map((rating) => (
                    <label key={rating} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${i < rating ? "fill-current" : ""}`}
                            />
                          ))}
                        </div>
                        <span className="text-sm ml-1">ও উপরে</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">{filteredProducts.length}</span> টি পণ্য পাওয়া গেছে
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">সাজান:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="text-gray-400 text-sm">পণ্যের ছবি</div>
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <Badge className="bg-red-500 text-white">স্টক নেই</Badge>
                        </div>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{product.category}</p>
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
                        {product.rating} ({product.reviews})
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
                      className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300"
                      disabled={!product.inStock}
                      onClick={() => setCartCount(prev => prev + 1)}
                    >
                      {product.inStock ? "কার্টে যোগ করুন" : "স্টক নেই"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📦</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  কোন পণ্য পাওয়া যায়নি
                </h3>
                <p className="text-gray-600">
                  অন্য ফিল্টার বা সার্চ টার্ম চেষ্টা করুন
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}