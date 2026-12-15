import React, { useMemo, useState } from "react";

// Heavy sitemap & regional links dataset taaki iska bundle chunk bada rahe
const regionalHubs = Array.from({ length: 8000 }, (_, i) => ({
  id: i + 1,
  city: `Hub-${i + 1}`,
  code: `IN-${100 + (i % 900)}`,
  active: i % 3 === 0,
}));

const footerLinks = {
  Company: ["About Us", "Careers", "Press", "Blog", "Partners"],
  Services: ["Matrimonial", "Product Store", "Video Demos", "Enterprise", "Consulting"],
  Support: ["Help Center", "Safety Tips", "Terms of Service", "Privacy Policy", "Contact"],
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const activeHubsCount = useMemo(() => {
    return regionalHubs.filter((hub) => hub.active).length;
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-12 bg-gray-900 text-gray-300 rounded-t-xl p-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand & Newsletter */}
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-white">AppBrand</h2>
          <p className="text-xs opacity-75 mt-2">
            Operating across {activeHubsCount} active regional hubs nationwide.
          </p>

          <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email for updates"
              className="input input-bordered input-sm bg-gray-800 text-white w-full"
            />
            <button type="submit" className="btn btn-sm btn-primary w-full">
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="text-xs text-green-400 mt-2">Subscribed successfully!</p>
          )}
        </div>

        {/* Link Columns */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="font-semibold text-white mb-3">{heading}</h3>
            <ul className="space-y-2 text-sm">
              {links.map((link) => (
                <li key={link} className="opacity-75 hover:opacity-100 cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-xs opacity-60">
        © {new Date().getFullYear()} AppBrand. Lazy-loaded Footer Chunk ({regionalHubs.length} directory entries).
      </div>
    </footer>
  );
};

export default Footer;