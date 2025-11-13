import React, { useEffect, useState } from "react";
import FilterBar from "./components/FilterBar";
import CompanyCard from "./components/CompanyCard";
import companiesData from "./data/companies.json";
import { motion } from "framer-motion";

export default function App() {
  const [companies] = useState(companiesData); // static
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    let data = [...companies];

    if (search) data = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
    if (industry) data = data.filter(c => c.industry === industry);
    if (sortBy === "name") data.sort((a,b) => a.name.localeCompare(b.name));
    if (sortBy === "location") data.sort((a,b) => a.location.localeCompare(b.location));

    setFiltered(data);
  }, [search, industry, sortBy, companies]);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Companies Directory</h1>
      <FilterBar setSearch={setSearch} setIndustry={setIndustry} setSortBy={setSortBy} />

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {filtered.map(c => (
          <motion.div key={c.id} layout initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.25}}>
            <CompanyCard company={c} />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && <p className="text-center text-gray-500 mt-8">No companies found.</p>}
    </div>
  );
}
