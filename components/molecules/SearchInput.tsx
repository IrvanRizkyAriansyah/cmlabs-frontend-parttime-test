"use client";

import React, { useState, useEffect } from "react";
import Input from "../atoms/Input";
import { SearchNormal1 } from "iconsax-reactjs";
import Button from "../atoms/Button";

type Props = {
  onSearch: (value: string) => void;
  placeholder?: string;
};

export default function SearchInput({ onSearch, placeholder }: Props) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    onSearch(value);
  };

  // Auto-handle search saat input dikosongkan
  useEffect(() => {
    if (value === "") {
      onSearch(""); // reset search
    }
  }, [value, onSearch]);

  return (
    <div className="flex gap-4">
      <Input
        placeholder={placeholder}
        icon={<SearchNormal1 color="#eb4000" />}
        value={value}
        onChange={setValue}
        onEnter={handleSearch}
      />
      <Button onClick={handleSearch} disabled={!value.trim()}>
        Search
      </Button>
    </div>
  );
}