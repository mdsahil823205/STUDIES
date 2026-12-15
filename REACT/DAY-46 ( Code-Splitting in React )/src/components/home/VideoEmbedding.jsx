import React, { memo, useMemo } from "react";

const heavyAnalytics = Array.from({ length: 20000 }, (_, i) => ({
  timestamp: `00:${i % 60}`,
  bitrate: `${1080 + (i % 500)}kbps`,
  frameDrop: i % 7 === 0,
}));

const VideoEmbedding = () => {
  const droppedFrames = useMemo(() => {
    return heavyAnalytics.filter((item) => item.frameDrop).length;
  }, []);

  return (
    <section className="m-auto flex flex-col items-center p-6 border rounded-lg">
      <h2 className="text-3xl font-semibold mb-7">Featured Product Video</h2>
      <div className="aspect-video w-full max-w-2xl bg-black rounded-lg overflow-hidden">
        <iframe
          className="w-full h-full"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="Product Demo"
          allowFullScreen
        />
      </div>
      <p className="text-xs opacity-60 mt-2">
        Stream Diagnostics Checked ({heavyAnalytics.length} frames, {droppedFrames} dropped)
      </p>
    </section>
  );
};

export default memo(VideoEmbedding);