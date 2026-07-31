"use client";

export default function Hero3D() {
  return (
    <section className="hero-video-section">
      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="/videos/pixelbin-video.mp4"
          type="video/mp4"
        />
      </video>

      <div className="video-overlay"></div>

      <div className="hero-center-content">
        <h1>
         MARCG Drones & <span>Innovations PVT.LTD</span>
        </h1>

        <p>
          Transforming Industries Through Drone Innovation
        </p>

        <p className="hero-desc">
          Advanced UAV Solutions for Solar Inspection,
          Thermal Analysis, Agriculture, Mapping,
          Industrial Inspection and Custom Drone Development.
        </p>

      
      </div>
    </section>
  );
}