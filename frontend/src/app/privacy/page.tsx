'use client';

export default function PrivacyPage() {
  return (
    <div className="relative w-full max-w-3xl mx-auto px-6 py-12 z-10 font-light text-xs text-white/70 leading-relaxed space-y-6">
      <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mb-8">
        Privacy Policy
      </h1>
      <p className="text-white/40">Last Updated: July 2026</p>

      <section className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wide font-display">1. Information Collection</h4>
        <p>We collect data when you fill out scoping forms, apply to job openings, or subscribe to newsletter updates. This includes name, email, phone numbers, CV files, and metadata metrics.</p>
      </section>

      <section className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wide font-display">2. Use of Information</h4>
        <p>Collected coordinates are processed strictly to compiler system scopes proposals, conduct interviews, or respond to service tickets. We do not sell or trade databases details to advertising agencies.</p>
      </section>

      <section className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wide font-display">3. Security Defenses</h4>
        <p>We deploy Helmet header configurations, JWT credentials protection, inputs sanitizers, and database constraints parameters to guard logs. However, absolute network transit security is not guaranteed.</p>
      </section>
    </div>
  );
}
