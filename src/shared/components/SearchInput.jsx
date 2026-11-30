"use client";

import { useState, useEffect } from "react";

export default function SearchInput({ onSearch }) {
  const useDebounce = (value, delay = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
      const timer = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => {
        clearTimeout(timer);
      };
    }, [value, delay]);

    return debouncedValue;
  };
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  return (
    <div className="flex justify-end">
      <div className="w-full max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full px-4 py-2 border border-gray-400 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-black 
                   transition duration-200 bg-gray-200 text-black"
        />
      </div>
    </div>
  );
}
