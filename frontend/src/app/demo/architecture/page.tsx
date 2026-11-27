'use client';

export default function ArchitectureDemoPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080b] flex flex-col">
      <iframe
        src="/demo/architecture.html"
        title="Aawas Design Consultant | 3D Luxury Elevation Demo"
        className="w-full h-screen border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
