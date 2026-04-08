import React from "react";
import Heading from "../atoms/Heading";

type Props = {
  ingredients: {
    name: string;
    measure: string;
  }[];
};

export default function IngredienList({ ingredients }: Props) {
  return (
    <div>
      <div className="rounded-xl bg-white p-4 flex flex-col gap-5">
        <Heading title="Ingredients" className="text-2xl!" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {ingredients?.map((i, index) => (
          <div key={index} className="flex gap-3">
            <div className="p-1 rounded-full bg-orange-500 w-fit h-fit mt-1">
                <div className="border-2 p-1 rounded-full border-white"></div>
            </div>
            <div>
            <h2 className="text-gray-700">{i.name}</h2>
            <p className="text-gray-500">{i.measure}</p>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
