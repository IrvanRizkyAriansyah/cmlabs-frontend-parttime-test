import Link from "next/link";
import React from "react";

export default function Footer() {
  const menu = [
    { link: "/", label: "Home" },
    { link: "#ingredients", label: "Ingredients" },
  ];

  return (
    <div className="py-12 bg-orange-800 text-white">
      <div className="grid md:grid-cols-3 grid-cols-1 gap-10 mb-8 px-4">
        <div>
          <h2 className="text-lg font-bold mb-4 font-serif text-primary">MealApp</h2>
          <p>Discover and cook delicious recipes from around the world.</p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-4">Links</h2>
          <div className="flex flex-col gap-2">
          {menu.map((m, index) => (
            <Link href={m.link} key={index} className="hover:font-semibold">
              {m.label}
            </Link>
          ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-4">About</h2>
          <p>
            Powered by TheMealDB API. Browse thousands of recipes from around
            the world.
          </p>
        </div>
      </div>
      <div className="border-t border-border pt-8 text-center">
        <p className="text-xs text-muted-foreground ">
          Copyright ©2026 MealApp. All rights reserved.
        </p>
      </div>
    </div>
  );
}
