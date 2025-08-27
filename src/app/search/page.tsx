"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  Star, 
  Heart, 
  ShoppingCart,
  TrendingUp,
  Clock,
  ArrowLeft
} from "lucide-react";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedCategory, setSelectedCategory] = useState("সব");
  const [sortBy, setSortBy] = useState("প্রাসঙ্গিক");
  const [priceRange, setPriceRange] = useState("সব");
  const [cartCount, setCartCount] = useState(0);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    "সব", "ইলেকট্রনিক্স", "পোশাক", "ঘরের সামগ্রী", "বই", "খেলনা", 
    "স্বাস্থ্যসেবা", "সৌন্দর্য", "ক্রীড়া", "গাড়ির যন্ত্রাংশ", "খাদ্য"
  ];

  const sortOptions = [
    "প্রাসঙ্গিক", "জনপ্রিয়", "নতুন", "দাম কম থেকে বেশি", "দাম বেশি থেকে কম", "রেটিং উচ্চ"
  ];

  const priceRanges = [
    "সব", "₹০ - ₹১,০০০", "₹১,০০০ - ₹৫,০০০", "₹৫,০০০ - ₹১০,০০০", "₹১০,০০০+"
  ];

  const allProducts = [
    {
      id: 1,
      name: "স্মার্টফোন এক্স",
      category: "ইলেকট্রনিক্স",
      price: "₹২৫,৯৯৯",
      originalPrice: "₹৩৫,৯৯৯",
      rating: 4.5,
      reviews: 1234,
      image: "/api/placeholder/200/200",
      inStock: true,
      tags: ["স্মার্টফোন", "মোবাইল", "অ্যান্ড্রয়েড", "৫জি"]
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
      inStock: true,
      tags: ["ল্যাপটপ", "কম্পিউটার", "গেমিং", "অফিস"]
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
      inStock: true,
      tags: ["ইয়ারফোন", "হেডফোন", "অডিও", "ব্লুটুথ"]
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
      inStock: true,
      tags: ["ওয়াচ", "ফিটনেস", "স্মার্টওয়াচ", "ওয়্যারেবল"]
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
      inStock: true,
      tags: ["শার্ট", "পোশাক", "ক্যাজুয়াল", "ফ্যাশন"]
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
      inStock: false,
      tags: ["জিন্স", "প্যান্ট", "পোশাক", "ফ্যাশন"]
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
      inStock: true,
      tags: ["কিচেন", "বাসন", "ঘরের সামগ্রী", "কুকওয়্যার"]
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
      inStock: true,
      tags: ["বেডশিট", "বেডিং", "ঘরের সামগ্রী", "কমফোর্ট"]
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
      inStock: true,
      tags: ["বই", "উপন্যাস", "বাংলা", "সাহিত্য"]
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
      inStock: true,
      tags: ["বই", "শিক্ষামূলক", "পাঠ্যবই", "জ্ঞান"]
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
      inStock: true,
      tags: ["কার", "খেলনা", "রিমোট কন্ট্রোল", "শিশু"]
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
      inStock: true,
      tags: ["পাজল", "গেম", "খেলনা", "বুদ্ধি"]
    }
  ];

  const trendingSearches = [
    "স্মার্টফোন", "ল্যাপটপ", "ইয়ারফোন", "শার্ট", "বই", "খেলনা"
  ];

  const recentSearches = [
    "ওয়্যারলেস ইয়ারফোন", "বাংলা বই", "ক্যাজুয়াল শার্ট"
  ];

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = (searchTerm: string) => {
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const results = allProducts.filter(product => {
        const searchLower = searchTerm.toLowerCase();
        return (
          product.name.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
      });
      
      setSearchResults(results);
      setIsLoading(false);
    }, 500);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(searchQuery.trim());
    }
  };

  const filteredResults = searchResults.filter(product => {
    const matchesCategory = selectedCategory === "সব" || product.category === selectedCategory;
    return matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-orange-500 text-white">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold">বাজার</div>
            </div>
            
            <div className="flex-1 max-w-2xl mx-4">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="বাজারে খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-12 text-gray-900"
                />
                <Button type="submit" className="absolute right-0 top-0 h-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-l-none">
                  <Search className="h-4 w-4" />
                </Button>
              </form>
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
            <span className="text-gray-700">খোঁজ: {query}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!query ? (
          // Search Suggestions Page
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">বাজারে খুঁজুন</h1>
              <p className="text-gray-600">লক্ষ লক্ষ পণ্যের মধ্যে আপনার পছন্দের পণ্যটি খুঁজুন</p>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="পণ্য, ব্র্যান্ড, বা বিভাগ খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-12 text-lg py-3"
                />
                <Button type="submit" className="absolute right-0 top-0 h-full bg-orange-500 hover:bg-orange-600 text-white rounded-l-none px-6">
                  <Search className="h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Trending Searches */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div className="flex items-center mb-4">
                <TrendingUp className="h-5 w-5 text-orange-500 mr-2" />
                <h2 className="text-lg font-semibold">জনপ্রিয় সার্চ</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((search, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery(search);
                      performSearch(search);
                    }}
                    className="hover:bg-orange-50 hover:text-orange-600"
                  >
                    {search}
                  </Button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center mb-4">
                  <Clock className="h-5 w-5 text-orange-500 mr-2" />
                  <h2 className="text-lg font-semibold">সাম্প্রতিক সার্চ</h2>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSearchQuery(search);
                        performSearch(search);
                      }}
                      className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg text-left"
                    >
                      <span>{search}</span>
                      <ArrowLeft className="h-4 w-4 text-gray-400 rotate-180" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Category Grid */}
            <div className="mt-12">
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
          </div>
        ) : (
          // Search Results Page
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
              </div>
            </div>

            {/* Search Results */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 mb-1">
                      "{query}" এর জন্য ফলাফল
                    </h1>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">{filteredResults.length}</span> টি পণ্য পাওয়া গেছে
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

              {/* Loading State */}
              {isLoading && (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">খোঁজা হচ্ছে...</p>
                </div>
              )}

              {/* Results Grid */}
              {!isLoading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredResults.map((product) => (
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
              )}

              {/* No Results */}
              {!isLoading && filteredResults.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">🔍</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    কোন ফলাফল পাওয়া যায়নি
                  </h3>
                  <p className="text-gray-600 mb-6">
                    "{query}" এর জন্য কোন পণ্য পাওয়া যায়নি
                  </p>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-500">চেষ্টা করুন:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSearchQuery("")}
                      >
                        ভিন্ন কিওয়ার্ড ব্যবহার করুন
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedCategory("সব")}
                      >
                        ফিল্টার পরিবর্তন করুন
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}