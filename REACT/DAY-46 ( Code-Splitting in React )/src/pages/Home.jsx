import React, { lazy, Suspense } from "react";
import { useInView } from "react-intersection-observer";

import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";

// Lazy imports
const VideoEmbedding = lazy(() => import("../components/home/VideoEmbedding"));
const ProductList = lazy(() => import("../components/home/ProductList"));
const Footer = lazy(() => import("../components/home/Footer"));

const Home = () => {
  // 1. Video ke liye trigger
  const { ref: videoRef, inView: showVideo } = useInView({
    triggerOnce: true,
    rootMargin: "200px",
  });

  // 2. ProductList ke liye trigger
  const { ref: productRef, inView: showProduct } = useInView({
    triggerOnce: true,
    rootMargin: "200px",
  });

  // 3. Footer ke liye trigger
  const { ref: footerRef, inView: showFooter } = useInView({
    triggerOnce: true,
    rootMargin: "200px",
  });

  return (
    <div>
      {/* Upar ka hissa turant load hoga */}
      <Hero />
      <Stats />

      {/* Video Section: Scroll karne par load hoga */}
      <div ref={videoRef} className="min-h-[400px]">
        {showVideo && (
          <Suspense fallback={<p>Loading Video...</p>}>
            <VideoEmbedding />
          </Suspense>
        )}
      </div>

      {/* ProductList Section: Scroll karne par load hoga */}
      <div ref={productRef} className="min-h-[500px]">
        {showProduct && (
          <Suspense fallback={<p>Loading Products...</p>}>
            <ProductList />
          </Suspense>
        )}
      </div>

      {/* Footer Section: Scroll karne par load hoga */}
      <div ref={footerRef} className="min-h-[250px]">
        {showFooter && (
          <Suspense fallback={<p>Loading Footer...</p>}>
            <Footer />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default Home;