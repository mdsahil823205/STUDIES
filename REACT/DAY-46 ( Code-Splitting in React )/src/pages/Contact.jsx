import React, { useState } from "react";

const supportCenters = Array.from({ length: 12000 }, (_, i) => ({
  id: `BR-${1000 + i}`,
  city: ["Kolkata", "Howrah", "Salt Lake", "Delhi", "Mumbai", "Chennai"][i % 6],
  address: `Sector ${(i % 25) + 1}, Tech Park Block ${String.fromCharCode(65 + (i % 6))}`,
  phone: `+91 98300 ${String(10000 + (i % 89999))}`,
  isOpen: i % 4 !== 0,
}));

const Contact = () => {
  const [searchCity, setSearchCity] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const matchedCenters = supportCenters.filter((c) =>
    c.city.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left: Contact Form */}
      <div className="p-6 border rounded-xl">
        <h1 className="text-2xl font-bold mb-4">Contact Support</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-3"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            className="input input-bordered w-full"
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            className="input input-bordered w-full"
          />
          <textarea
            placeholder="Describe your issue..."
            required
            className="textarea textarea-bordered w-full h-28"
          />
          <button type="submit" className="btn btn-primary w-full">
            Send Message
          </button>
        </form>
        {submitted && (
          <p className="text-green-500 text-sm mt-3">
            Ticket raised! Our team will reach out shortly.
          </p>
        )}
      </div>

      {/* Right: Heavy Branch Directory */}
      <div className="p-6 border rounded-xl">
        <h2 className="text-xl font-bold mb-2">
          Find Support Center ({matchedCenters.length})
        </h2>
        <input
          type="text"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          placeholder="Search city (e.g. Kolkata, Salt Lake)..."
          className="input input-bordered input-sm w-full mb-4"
        />
        <div className="space-y-2 max-h-72 overflow-y-auto">
          {matchedCenters.slice(0, 40).map((center) => (
            <div key={center.id} className="p-3 border rounded text-sm">
              <div className="flex justify-between font-semibold">
                <span>{center.city} ({center.id})</span>
                <span className={center.isOpen ? "text-green-500" : "text-red-500"}>
                  {center.isOpen ? "Open" : "Closed"}
                </span>
              </div>
              <p className="text-xs opacity-70">{center.address}</p>
              <p className="text-xs opacity-60">{center.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;