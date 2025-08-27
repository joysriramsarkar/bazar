"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  Star, 
  Truck, 
  Shield, 
  RotateCcw, 
  ChevronLeft,
  Plus,
  Minus
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const product = {
    id: params.id,
    name: "স্মার্টফোন এক্স প্রো",
    brand: "টেকব্র্যান্ড",
    price: "₹২৫,৯৯৯",
    originalPrice: "₹৩৫,৯৯৯",
    rating: 4.5,
    reviews: 1234,
    inStock: true,
    category: "ইলেকট্রনিক্স",
    description: "স্মার্টফোন এক্স প্রো হল সর্বাধুনিক প্রযুক্তি সমৃদ্ধ একটি স্মার্টফোন যা আপনার দৈনন্দিন জীবনকে আরও সহজ এবং আনন্দময় করে তুলবে। এতে রয়েছে শক্তিশালী প্রসেসর, উন্নত ক্যামেরা, এবং দীর্ঘস্থায়ী ব্যাটারি।",
    features: [
      "৬.৭ ইঞ্চি অ্যামোলেড ডিসপ্লে",
      "১২৮ জিবি স্টোরেজ",
      "৮ জিবি র্যাম",
      "৪৮ মেগাপিক্সেল ট্রিপল ক্যামেরা",
      "৫০০০ এমএএইচ ব্যাটারি",
      "৫জি সাপোর্ট",
      "ফাস্ট চার্জিং",
      "ওয়াটার রেসিস্ট্যান্ট"
    ],
    specifications: {
      "ডিসপ্লে": "৬.৭ ইঞ্চি অ্যামোলেড, ১২০হার্টজ রিফ্রেশ রেট",
      "প্রসেসর": "অক্টা-কোর ২.৮ গিগাহার্টজ",
      "র্যাম": "৮ জিবি এলপিডিডিআর৫",
      "স্টোরেজ": "১২৮ জিবি ইন্টারনাল, এক্সপান্ডেবল আপটু ৫১২ জিবি",
      "রিয়ার ক্যামেরা": "৪৮ এমপি + ১২ এমপি + ৫ এমপি",
      "ফ্রন্ট ক্যামেরা": "১৬ এমপি",
      "ব্যাটারি": "৫০০০ এমএএইচ, ৬৭ও ফাস্ট চার্জিং",
      "অপারেটিং সিস্টেম": "অ্যান্ড্রয়েড ১৪",
      "নেটওয়ার্ক": "৫জি, ৪জি এলটিই, ৩জি, ২জি",
      "সিম": "ডুয়াল ন্যানো সিম",
      "ওজন": "১৮৯ গ্রাম",
      "মাত্রা": "১৫৮.৫ x ৭৪.৮ x ৮.২ মিমি"
    },
    images: [
      "/api/placeholder/600/600",
      "/api/placeholder/600/600",
      "/api/placeholder/600/600",
      "/api/placeholder/600/600"
    ],
    colors: [
      { name: "কালো", value: "black" },
      { name: "সাদা", value: "white" },
      { name: "নীল", value: "blue" }
    ],
    storage: [
      { name: "১২৮ জিবি", price: "₹২৫,৯৯৯" },
      { name: "২৫৬ জিবি", price: "₹২৯,৯৯৯" },
      { name: "৫১২ জিবি", price: "₹৩৫,৯৯৯" }
    ]
  };

  const relatedProducts = [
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

  const reviews = [
    {
      id: 1,
      name: "রহিম উদ্দিন",
      rating: 5,
      date: "২০২৪-০১-১৫",
      comment: "অসাধারণ পণ্য! ক্যামেরা খুব ভালো এবং ব্যাটারি লাইফ দীর্ঘস্থায়ী।"
    },
    {
      id: 2,
      name: "ফাতেমা বেগম",
      rating: 4,
      date: "২০২৪-০১-১০",
      comment: "ভালো পারফরম্যান্স, কিন্তু দাম একটু বেশি।"
    },
    {
      id: 3,
      name: "করিম খান",
      rating: 5,
      date: "২০২৪-০১-০৫",
      comment: "সবকিছু ঠিক আছে, ডেলিভারি খুব দ্রুত ছিল।"
    }
  ];

  const handleAddToCart = () => {
    setCartCount(prev => prev + quantity);
  };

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
            <a href="/products" className="text-orange-500 hover:text-orange-600">পণ্যসমূহ</a>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-lg shadow-sm flex items-center justify-center">
              <div className="text-gray-400 text-lg">পণ্যের ছবি {selectedImage + 1}</div>
            </div>
            
            {/* Thumbnail Images */}
            <div className="flex space-x-2">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  className={`w-20 h-20 bg-white rounded border-2 ${
                    selectedImage === index ? "border-orange-500" : "border-gray-200"
                  } flex items-center justify-center`}
                  onClick={() => setSelectedImage(index)}
                >
                  <div className="text-gray-400 text-xs">ছবি {index + 1}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-600">ব্র্যান্ড: {product.brand}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating) ? "fill-current" : ""
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-gray-600">{product.rating}</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600">{product.reviews} রিভিউ</span>
              <span className="text-gray-400">|</span>
              <Badge className={`${product.inStock ? "bg-green-500" : "bg-red-500"}`}>
                {product.inStock ? "স্টকে আছে" : "স্টক নেই"}
              </Badge>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                <span className="text-xl text-gray-500 line-through">{product.originalPrice}</span>
                <Badge className="bg-red-500 text-white">
                  {Math.round(
                    ((parseInt(product.originalPrice.replace(/[^\d]/g, "")) -
                      parseInt(product.price.replace(/[^\d]/g, ""))) /
                      parseInt(product.originalPrice.replace(/[^\d]/g, ""))) *
                      100
                  )}% ছাড়
                </Badge>
              </div>
              <p className="text-green-600 font-medium">সেভ করুন {parseInt(product.originalPrice.replace(/[^\d]/g, "")) - parseInt(product.price.replace(/[^\d]/g, ""))} টাকা</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">বর্ণনা</h3>
              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* Variants */}
            <div className="space-y-4">
              {/* Color Selection */}
              <div>
                <h4 className="font-medium mb-2">রং</h4>
                <div className="flex space-x-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.value}
                      className="px-4 py-2 border rounded-lg hover:border-orange-500"
                    >
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Storage Selection */}
              <div>
                <h4 className="font-medium mb-2">স্টোরেজ</h4>
                <div className="flex space-x-2">
                  {product.storage.map((storage) => (
                    <button
                      key={storage.name}
                      className="px-4 py-2 border rounded-lg hover:border-orange-500"
                    >
                      {storage.name} - {storage.price}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h4 className="font-medium mb-2">পরিমাণ</h4>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 text-center min-w-12">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-gray-600">মোট: {parseInt(product.price.replace(/[^\d]/g, "")) * quantity} টাকা</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button 
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3"
                disabled={!product.inStock}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                কার্টে যোগ করুন
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Delivery Info */}
            <div className="bg-blue-50 p-4 rounded-lg space-y-2">
              <div className="flex items-center space-x-2">
                <Truck className="h-5 w-5 text-blue-600" />
                <span className="text-sm">ফ্রি ডেলিভারি ২-৩ কার্যদিবসের মধ্যে</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm">৭ দিনের রিপ্লেসমেন্ট গ্যারান্টি</span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw className="h-5 w-5 text-blue-600" />
                <span className="text-sm">৩০ দিনের রিটার্ন পলিসি</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <Tabs defaultValue="features" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="features">বৈশিষ্ট্য</TabsTrigger>
              <TabsTrigger value="specifications">স্পেসিফিকেশন</TabsTrigger>
              <TabsTrigger value="reviews">রিভিউ ({reviews.length})</TabsTrigger>
              <TabsTrigger value="shipping">শিপিং</TabsTrigger>
            </TabsList>
            
            <TabsContent value="features" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="specifications" className="mt-6">
              <div className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b">
                    <span className="font-medium">{key}</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="mt-6">
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b pb-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "fill-current" : ""
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-medium">{review.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="shipping" className="mt-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">ডেলিভারি তথ্য</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• ঢাকা মহানগরীতে ২-৩ কার্যদিবস</li>
                    <li>• ঢাকার বাইরে ৩-৫ কার্যদিবস</li>
                    <li>• ক্যাশ অন ডেলিভারি উপলব্ধ</li>
                    <li>• অনলাইন পেমেন্টে ৫% ছাড়</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">রিটার্ন পলিসি</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• ৩০ দিনের মধ্যে রিটার্ন করা যাবে</li>
                    <li>• পণ্য অবশ্যই ব্যবহৃত না হতে হবে</li>
                    <li>• মূল প্যাকেজিং সহ রিটার্ন করতে হবে</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">সম্পর্কিত পণ্য</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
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
                  </div>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600">
                    কার্টে যোগ করুন
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}