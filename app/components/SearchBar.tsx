"use client";

import React from "react";
import "../styles/searchbar.css";
import { SearchBarProps } from "@/types/module";


export default function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="customer-search-input"
        placeholder={placeholder || "Search..."}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
