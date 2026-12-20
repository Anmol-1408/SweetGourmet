"use client";

import { Product } from "@/sanity.types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, Shield, Award } from "lucide-react";

interface ProductSpecsProps {
  product: Product;
}

const ProductSpecs = ({ product }: ProductSpecsProps) => {
  const isStockUnknown =
    product.stock === undefined || product.stock === null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
      {/* Product Features */}
      <Card className="border-2 border-gray-100 hover:border-shop_light_green/30 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-shop_orange" />
            <CardTitle className="text-sm font-semibold">
              Product Info
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Availability:</span>
            <Badge
              variant={
                product?.stock === 0
                  ? "destructive"
                  : isStockUnknown
                  ? "secondary"
                  : "default"
              }
              className={
                product?.stock === 0
                  ? ""
                  : isStockUnknown
                  ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }
            >
              {product?.stock === 0
                ? "Out of Stock"
                : isStockUnknown
                ? "Check availability"
                : `${product.stock} Available`}
            </Badge>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Product ID:</span>
            <span className="font-medium text-xs text-gray-500">
              #
              {(product.slug?.current || product._id)
                .slice(-8)
                .toUpperCase()}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Estimate */}
      <Card className="border-2 border-gray-100 hover:border-shop_light_green/30 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-shop_orange" />
            <CardTitle className="text-sm font-semibold">
              Delivery Estimate
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="text-gray-600">
            Estimated: 2-5 business days, depending on location
          </div>
        </CardContent>
      </Card>

      {/* Product Care */}
      <Card className="border-2 border-gray-100 hover:border-shop_light_green/30 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-shop_orange" />
            <CardTitle className="text-sm font-semibold">
              Storage & Care
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="text-gray-600">Store in a cool, dry place</div>
          <div className="text-gray-600">
            Keep chocolate away from heat and direct sunlight
          </div>
          <div className="text-gray-600">
            Follow storage directions on the product packaging
          </div>
        </CardContent>
      </Card>

      {/* Treat Information */}
      <Card className="border-2 border-gray-100 hover:border-shop_light_green/30 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-shop_orange" />
            <CardTitle className="text-sm font-semibold">
              Sweet Treats
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="text-gray-600">Chocolates, candies, and snacks</div>
          <div className="text-gray-600">Perfect for gifting and sharing</div>
          <div className="text-gray-600">
            Check the package for ingredients and allergen information
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductSpecs;
