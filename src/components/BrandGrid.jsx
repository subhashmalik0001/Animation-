import React, { useMemo, useState, useCallback } from 'react';

// Contract
// Props: none (self-contained). You can wrap with your layout as needed.
// Behavior: Renders header + paragraph centered across columns 2-3, followed by a 4x2 brand grid.
// Styling: Tailwind classes; relies on your Tailwind setup in the host app.

const brandLogos = {
  0: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png",
  1: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/2560px-Microsoft_logo_%282012%29.svg.png",
  2: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Tata_Consultancy_Services_old_logo.svg/2560px-Tata_Consultancy_Services_old_logo.svg.png",
  3: "https://s32519.pcdn.co/wp-content/uploads/2025/05/logo.png",
  4: "https://cdn.freebiesupply.com/logos/large/2x/flipkart-logo-png-transparent.png",
  5: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png",
  6: "https://upload.wikimedia.org/wikipedia/commons/6/61/Samsung_old_logo_before_year_2015.svg",
  7: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/KPMG_blue_logo.svg/2560px-KPMG_blue_logo.svg.png",
  8: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Logo_of_Deloitte.svg/1280px-Logo_of_Deloitte.svg.png",
};

function BrandGrid() {
  // Precompute keys once for performance
  const brandKeys = useMemo(() => Object.keys(brandLogos), []);

  return (
    <div className="w-full bg-white py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-4 p-4 gap-y-8">
        <div className="col-start-2 col-span-2">
          <h1 className="font-semibold text-4xl mb-5 text-black">
            Top-Tier Companies in <br /> Our Placement Network
          </h1>
          <p className="mb-5 font-semibold text-gray-500 text-lg">
            See how Chandigarh University
            students prepare and bag <br />
            Rs. 1.7 CR international
            placements at top companies!
          </p>
        </div>

        <div className="col-span-4">
          <div className="grid gap-px border border-gray-300 w-full p-1">
            <div className="grid grid-cols-4 gap-px border border-gray-300 w-full text-black">
              {Array.from({ length: 8 }).map((_, i) => (
                <LogoCell key={i} initialIndex={i % brandKeys.length} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoCell({ initialIndex }) {
  const [logoUrl, setLogoUrl] = useState(brandLogos[initialIndex]);
  const [fading, setFading] = useState(false);

  const onEnter = useCallback(() => {
    setFading(true);
    // match ~200ms fade then swap
    setTimeout(() => {
      const keys = Object.keys(brandLogos);
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      setLogoUrl(brandLogos[randomKey]);
      setFading(false);
    }, 200);
  }, []);

  return (
    <div
      className="flex items-center justify-center h-24 border border-dashed border-gray-300 p-4 overflow-hidden bg-white"
      onMouseEnter={onEnter}
    >
      <img
        src={logoUrl}
        alt="Brand Logo"
        className={
          "max-w-full max-h-full object-contain transition-opacity duration-300 ease-in-out " +
          (fading ? "opacity-0" : "opacity-100")
        }
      />
    </div>
  );
}

export default BrandGrid;
