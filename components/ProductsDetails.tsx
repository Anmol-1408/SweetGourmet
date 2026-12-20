"use client";

import type { Product } from "@/sanity.types";

export type ProductDetailsProduct = Product & {
  detailedDescription?: string;
  additionalInformation?: Array<{
    _key: string;
    label?: string;
    value?: string;
  }>;
};

interface ProductsDetailsProps {
  product: ProductDetailsProduct;
}

const ProductsDetails = ({ product }: ProductsDetailsProps) => {
  const description = product.detailedDescription;
  const additionalInformation = product.additionalInformation || [];

  if (!description && additionalInformation.length === 0) {
    return null;
  }

  return (
    <div className="w-full space-y-8 mb-10">
      {description && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-shop_dark_green mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-shop_orange rounded-full"></span>
            Description
          </h2>
          <div className="prose prose-sm max-w-none whitespace-pre-line text-gray-600">
            {description}
          </div>
        </div>
      )}

      {additionalInformation.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-shop_dark_green mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-shop_orange rounded-full"></span>
            Additional Information
          </h2>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <tbody className="bg-white divide-y divide-gray-200">
                {additionalInformation.map((item) => (
                  <tr
                    key={item._key}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 w-1/3">
                      {item.label}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsDetails;
