'use client';

export default function TermsPage() {
  return (
    <div className="relative w-full max-w-3xl mx-auto px-6 py-12 z-10 font-light text-xs text-white/70 leading-relaxed space-y-6">
      <h1 className="text-3xl font-black font-display text-white uppercase tracking-tight mb-8">
        Terms of Service
      </h1>
      <p className="text-white/40">Last Updated: July 2026</p>

      <section className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wide font-display">1. Scoping Scope Agreement</h4>
        <p>All project proposals are scoped under Sprint checklists matching our 9-stage engineering blueprint. Adjustments to price brackets or timeline milestones are detailed in SLA support files.</p>
      </section>

      <section className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wide font-display">2. Intellectual Properties</h4>
        <p>Code deliverables, database relationships charts, visual layouts, and system configurations are fully transferred to the client upon final billing settlement checks.</p>
      </section>

      <section className="space-y-3">
        <h4 className="text-sm font-bold text-white uppercase tracking-wide font-display">3. Limitations of Liability</h4>
        <p>AP Technologies is not liable for service downtime, server configuration failures, or third-party API changes once products are compiled and deployed to public hosting.</p>
      </section>
    </div>
  );
}
