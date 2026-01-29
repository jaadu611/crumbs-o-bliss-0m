import { Play } from "lucide-react";

interface VideoProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
}

// Pure Functional Component (SSR Friendly)
const VideoPlayer = ({ src, poster, title, className }: VideoProps) => (
  <div className={`relative w-full h-full group ${className}`}>
    <video
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      className="w-full h-full object-cover"
      aria-label={title}
      // Note: autoPlay usually requires JS or user interaction in many browsers
      // but 'muted autoPlay' often works on page load.
      autoPlay
    />
    {/* Overlay Play Icon */}
    <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50">
        <Play className="w-5 h-5 text-white fill-white" />
      </div>
    </div>
  </div>
);

const VideoGallery = () => {
  const secondaryVideos = [
    {
      src: "https://assets.mixkit.co/videos/preview/mixkit-confectioner-decorating-a-chocolate-cake-41927-large.mp4",
      title: "Cake Artistry",
      poster:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    },
    {
      src: "https://assets.mixkit.co/videos/preview/mixkit-melted-cheese-pizza-close-up-41923-large.mp4",
      title: "Melting Moments",
      poster:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    },
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-background overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="text-left">
          <span className="inline-block px-4 py-1 mb-6 text-xs font-bold tracking-[0.3em] uppercase border border-(--badge-border) text-(--badge-text) rounded-full font-mono">
            Behind the Scenes
          </span>
          <h2 className="text-4xl md:text-7xl font-bold text-(--text-heading-grad-from) font-serif leading-tight">
            Crafting
            <br />
            Perfection
          </h2>
        </div>
        <p className="max-w-md text-(--text-body-color) font-serif italic text-xl md:text-3xl text-right md:text-left leading-relaxed">
          "From the wood-fired oven to your plate, experience the art of
          baking."
        </p>
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 h-auto md:h-175 max-w-7xl mx-auto">
        {/* Main Video: Entry animation via Tailwind */}
        <div className="md:col-span-8 h-100 md:h-full rounded-4xl overflow-hidden shadow-2xl border border-(--lp-card-border) relative animate-in fade-in zoom-in-95 duration-1000">
          <VideoPlayer
            src="/assets/videos/cake-edit.mp4"
            poster="/assets/images/video-poster-main.jpg"
            title="Let's Bliss Together"
          />
          <div className="absolute bottom-10 left-10 z-20 pointer-events-none">
            <div className="flex items-center gap-3 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/90 font-sans">
                Live
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold font-serif text-white mb-3 shadow-black drop-shadow-md">
              Let's Bliss Together
            </h3>
          </div>
        </div>

        {/* Secondary Videos */}
        <div className="md:col-span-4 flex flex-col gap-6 md:gap-8 h-full">
          {secondaryVideos.map((vid, idx) => (
            <div
              key={idx}
              className={`relative flex-1 rounded-4xl overflow-hidden border border-(--lp-card-border) group min-h-62.5 
                animate-in fade-in slide-in-from-right-10 duration-1000 delay-${idx * 200}`}
            >
              <VideoPlayer {...vid} />
              <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
                <h4 className="text-xl font-bold font-serif text-white drop-shadow-md">
                  {vid.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
