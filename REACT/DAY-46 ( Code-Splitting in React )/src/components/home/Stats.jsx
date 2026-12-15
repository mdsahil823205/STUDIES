import React from "react";

const Stats = () => {
  return (
    <section className="grid grid-cols-3 gap-4 my-6">
      <div className="p-4 border rounded-lg text-center">
        <h2 className="text-2xl font-bold">15K+</h2>
        <p className="text-sm opacity-70">Products</p>
      </div>
      <div className="p-4 border rounded-lg text-center">
        <h2 className="text-2xl font-bold">99.9%</h2>
        <p className="text-sm opacity-70">Uptime</p>
      </div>
      <div className="p-4 border rounded-lg text-center">
        <h2 className="text-2xl font-bold">24/7</h2>
        <p className="text-sm opacity-70">Support</p>
      </div>
    </section>
  );
};

export default Stats;