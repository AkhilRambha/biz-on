// src/components/VideosSection.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import video1 from "../assets/videos/video1.mp4";
import video2 from "../assets/videos/video2.mp4";
import video3 from "../assets/videos/video3.mp4";
import video4 from "../assets/videos/video4.mp4";
const videos = [
  { title: "Video 1", src: video1 },
  { title: "Video 2", src: video2 },
  { title: "Video 3", src: video3 },
  { title: "Video 4", src: video4 },
];

export default function VideosSection() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold">Our Videos</h2>
          <p className="text-slate-400 mt-2">
            Watch our latest content and tutorials
          </p>
        </motion.div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-black"
              onClick={() => setActiveVideo(video.src)}
            >
              <video
                src={videos.src}
                className="w-full h-48 object-cover rounded-2xl"
                muted
                autoPlay
                loop
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                <span className="text-white text-lg font-semibold">{video.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

     {activeVideo && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
    onClick={() => setActiveVideo(null)} // close on backdrop click
  >
    <div
      className="relative w-full max-w-5xl"
      onClick={(e) => e.stopPropagation()} // prevent close on video click
    >
      {/* Close button */}
      <button
        className="absolute top-4 right-4 text-white text-3xl font-bold z-50"
        onClick={() => setActiveVideo(null)}
      >
        &times;
      </button>

      {/* Video without sound */}
      <video
        src={activeVideo}
        autoPlay
        muted
        playsInline
        controls={false}   // 🔇 hides play/pause/volume controls
        className="w-full max-h-[300px] rounded-2xl object-contain"
      />
    </div>
  </div>
)}

      </div>
    </section>
  );
}
