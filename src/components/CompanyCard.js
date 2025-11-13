import React from "react";
import { Building2, MapPin, Briefcase } from "lucide-react";

export default function CompanyCard({ company }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-5 border border-gray-100">
      <div className="flex items-center gap-3 mb-3">
        <Building2 className="text-blue-500 w-6 h-6" />
        <h2 className="text-lg font-semibold">{company.name}</h2>
      </div>
      <p className="text-gray-600 flex items-center gap-2"><MapPin className="w-4 h-4" />{company.location}</p>
      <p className="text-gray-600 flex items-center gap-2"><Briefcase className="w-4 h-4" />{company.industry}</p>
    </div>
  );
}
