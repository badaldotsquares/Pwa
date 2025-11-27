"use client";

import React from "react";
import { Props } from "../types/module";
export default function TextField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  type = "text",
}: Props) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontWeight: 600 }}>{label}</label>

      <input
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        type={type}
        style={{
          width: "100%",
          padding: 10,
          borderRadius: 8,
          border: "1px solid #ccc",
          marginTop: 5,
        }}
      />

      {error && (
        <p style={{ fontSize: 14, color: "red", marginTop: 5 }}>{error}</p>
      )}
    </div>
  );
}
