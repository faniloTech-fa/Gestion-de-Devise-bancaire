import React from "react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Rechercher...",
}) {
  return (
    <div className="mb-4">
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-500"
        placeholder={placeholder}
      />
    </div>
  );
}
