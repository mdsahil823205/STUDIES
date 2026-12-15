import React, { useState } from "react";

const milestones = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  year: 2010 + (i % 17),
  region: ["Kolkata", "Mumbai", "Delhi", "Bangalore", "Pune"][i % 5],
  title: `Enterprise Milestone #${i + 1}`,
  details: `Expanded infrastructure and served ${(i + 1) * 15} active customers across regional hubs.`,
}));

const About = () => {
  const [selectedYear, setSelectedYear] = useState(2026);

  const filteredMilestones = milestones.filter((m) => m.year === selectedYear);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="bg-gray-900 text-white p-8 rounded-xl mb-6">
        <h1 className="text-3xl font-bold">About Our Journey</h1>
        <p className="opacity-75 mt-2">
          Heavy About Page Chunk ({milestones.length} archival records loaded on route visit)
        </p>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <label className="font-semibold">Filter by Year:</label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          className="select select-bordered select-sm"
        >
          {Array.from({ length: 17 }, (_, i) => 2010 + i).map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
        <span className="text-sm opacity-70">
          Showing {filteredMilestones.length} records
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto p-2 border rounded-lg">
        {filteredMilestones.slice(0, 50).map((item) => (
          <div key={item.id} className="p-4 border rounded-lg">
            <span className="badge badge-primary badge-sm">{item.region}</span>
            <h3 className="font-bold mt-2">{item.title}</h3>
            <p className="text-xs opacity-75 mt-1">{item.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;