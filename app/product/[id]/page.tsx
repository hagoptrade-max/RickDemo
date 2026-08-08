import { notFound } from "next/navigation";
import { wheels, tires, accessories } from "@/lib/data";
import { ProductView } from "@/components/product-view";

export function generateStaticParams() {
  return [...wheels, ...tires, ...accessories].map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const wheel = wheels.find((w) => w.id === id);
  if (wheel) {
    return (
      <ProductView
        variant="wheel"
        id={wheel.id}
        brand={wheel.brand}
        model={wheel.model}
        subtitle={wheel.finish}
        size={wheel.size}
        price={wheel.price}
        rating={wheel.rating}
        reviews={wheel.reviews}
        image={wheel.image}
        tags={wheel.tags}
      />
    );
  }
  const tire = tires.find((t) => t.id === id);
  if (tire) {
    return (
      <ProductView
        variant="tire"
        id={tire.id}
        brand={tire.brand}
        model={tire.model}
        subtitle={tire.type.replace("-", " ")}
        size={tire.size}
        price={tire.price}
        rating={tire.rating}
        reviews={tire.reviews}
        image={tire.image}
      />
    );
  }
  const acc = accessories.find((a) => a.id === id);
  if (acc) {
    return (
      <ProductView
        variant="accessory"
        id={acc.id}
        brand={acc.brand}
        model={acc.name}
        subtitle={acc.category.replace("-", " ")}
        size=""
        price={acc.price}
        rating={acc.rating}
        reviews={acc.reviews}
        image={acc.image}
        tags={acc.tag ? [acc.tag] : undefined}
      />
    );
  }
  notFound();
}
