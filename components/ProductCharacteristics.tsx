import type { Product, BRAND_QUERYResult } from "@/sanity.types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

type ProductWithCollection = Product & {
  collection?: string;
};

interface ProductCharacteristicsProps {
  product: ProductWithCollection;
  brand: BRAND_QUERYResult | null;
}

const variantLabels: Record<NonNullable<Product["variant"]>, string> = {
  gadget: "Chocolate",
  appliances: "Candy",
  refrigerators: "Snacks",
  others: "Other sweets",
};

const ProductCharacteristics = ({
  product,
  brand,
}: ProductCharacteristicsProps) => {
  const characteristics = [
    { label: "Brand", value: brand?.[0]?.brandName },
    { label: "Collection", value: product.collection?.trim() || undefined },
    {
      label: "Treat type",
      value: product.variant ? variantLabels[product.variant] : undefined,
    },
    {
      label: "Availability",
      value:
        typeof product.stock === "number"
          ? product.stock > 0
            ? "In stock"
            : "Out of stock"
          : undefined,
    },
  ].filter(
    (characteristic): characteristic is { label: string; value: string } =>
      Boolean(characteristic.value)
  );

  if (characteristics.length === 0) {
    return null;
  }

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger className="font-bold">
          {product.name}: Product Details
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-1">
          {characteristics.map(({ label, value }) => (
            <p
              key={label}
              className="flex items-center justify-between gap-4"
            >
              <span>{label}:</span>
              <span className="font-semibold tracking-wide">{value}</span>
            </p>
          ))}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProductCharacteristics;
