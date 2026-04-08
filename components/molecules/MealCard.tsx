import { ReceiptItem } from "iconsax-reactjs";
import Image from "next/image";
import React from "react";

type Props = {
  imageLink?: string;
  title?: string;
};

export default function MealCard({ title, imageLink }: Props) {
  return (
    <div className="group rounded-xl outline-2 outline-amber-600/20 bg-white hover:outline-2 hover:outline-amber-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="relative w-full h-50 overflow-hidden rounded-t-xl">
        <Image
          src={imageLink ?? ""}
          alt="img"
          fill
          className="object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="font-serif text-xl mb-3 text-start transition-colors duration-300 group-hover:text-orange-600 font-semibold truncate">
          {title}
        </p>
        <div className="flex gap-3 items-center text-sm">
          <ReceiptItem size={18} />
          View Recipe
        </div>
      </div>
    </div>
  );
}