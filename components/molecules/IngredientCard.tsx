import Image from "next/image";
import React from "react";

type Props = {
  imageLink?: string;
  title?: string;
};

export default function IngredientCard({ title, imageLink }: Props) {
  return (
    <div className="group rounded-lg hover:outline-2 hover:outline-amber-600 hover:shadow-lg hover:-translate-y-1 outline-2 outline-amber-600/20 p-4 bg-white">
      <div className="relative w-full h-50 mb-4">
        <Image
          src={imageLink ?? ""}
          alt="img"
          fill
          className="object-cover rounded-md transition-transform duration-300 group-hover:scale-105" 
        />
      </div>

      <p className="text-center text-foreground font-serif transition-colors duration-300 group-hover:text-orange-600 font-semibold">{title}</p>
    </div>
  );
}
