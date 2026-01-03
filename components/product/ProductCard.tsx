"use client";

import Image from "next/image";
import type { ProductCardProps } from "@/types";

export function ProductCard({ product }: ProductCardProps) {
  const { title, price, category, image } = product;

  return (
    <div
      className="
        group
        rounded-xl
        border border-zinc-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
        cursor-pointer
      "
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-zinc-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw,
                 (max-width: 1024px) 50vw,
                 33vw"
          className="
            object-cover
            transition-transform
            duration-300
            group-hover:scale-105
            
          "
        />
      </div>

      <div className="mt-4 space-y-1">
        <h2 className="text-sm font-medium text-zinc-900 line-clamp-1">
          {title}
        </h2>

        <p className="text-xs text-zinc-500 capitalize">{category}</p>

        <p className="text-base font-semibold text-zinc-900">${price}</p>
      </div>
    </div>
  );
}
