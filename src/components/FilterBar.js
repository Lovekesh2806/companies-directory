import React from "react";
import { Search, Filter } from "lucide-react";

export default function FilterBar({ setSearch, setIndustry, setSortBy }) {
  return (
    <div className="flex flex-wrap items-center gap-4 bg-white shadow-md p-4 rounded-2xl">
      <div className="flex items-center border rounded-lg px-3 py-2 w-full sm:w-1/3 bg-gray-50">
        <Search className="w-4 h-4 text-gray-400 mr-2" />
        <input
          className="bg-transparent outline-none w-full"
          placeholder="Search company..."
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <Filter className="w-4 h-4 text-gray-400 mr-2" />
        <select onChange={e => setIndustry(e.target.value)} className="bg-transparent outline-none">
          <option value="">All Industries</option>
          <option value="Technology">Technology</option>
          <option value="E-commerce">E-commerce</option>
          <option value="IT Services">IT Services</option>
          <option value="Consulting">Consulting</option>
        </select>
      </div>

      <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
        <select onChange={e => setSortBy && setSortBy(e.target.value)} className="bg-transparent outline-none">
          <option value="">Sort by</option>
          <option value="name">Company Name</option>
          <option value="location">Location</option>
        </select>
      </div>
    </div>
  );
}
