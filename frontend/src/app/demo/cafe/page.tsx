'use client';

export default function CafeDemoPage() {
  return (
    <div className="w-full min-h-screen bg-[#07090e] flex flex-col">
      <iframe
        src="/demo/cafe.html"
        title="AP Technologies 3D Cafe Experience Demo"
        className="w-full h-screen border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
}
