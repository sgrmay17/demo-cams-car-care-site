"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";

function CheckIcon({ color = "#16A34A", size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function PhoneIcon({ color = "currentColor", size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function StarIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#F59E0B" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MapPinIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ToolIcon({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function ClockIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function WhatsAppIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function ShieldIcon({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    vehicleReg: "",
    service: "",
    message: "",
  });
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    setFormState("sending");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormState("sent");
        setFormData({ name: "", phone: "", email: "", vehicleReg: "", service: "", message: "" });
        setTimeout(() => setFormState("idle"), 6000);
      } else {
        alert("Something went wrong. Please call us instead on " + siteConfig.phone);
        setFormState("idle");
      }
    } catch {
      alert("Something went wrong. Please call us instead on " + siteConfig.phone);
      setFormState("idle");
    }
  }

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="bg-[#000080] px-5 py-3.5 flex justify-between items-center sticky top-0 z-50 border-b-2 border-[#CC7733]">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E0A268] to-[#B35500] flex items-center justify-center">
            <ToolIcon size={18} color="#000080" />
          </div>
          <div>
            <div className="text-white text-[15px] font-bold tracking-tight leading-tight">
              {siteConfig.businessName}
            </div>
            <div className="text-[#F2C79A] text-[11px]">
              Mobile Mechanic &middot; High Wycombe
            </div>
          </div>
        </div>
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          className="text-[#E0A268] text-[13px] font-semibold flex items-center gap-1.5 hover:text-[#F2C79A] transition-colors"
        >
          <PhoneIcon color="#E0A268" size={13} />
          <span className="hidden sm:inline">{siteConfig.phone}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#CC7733] via-[#B35500] to-[#994700] px-6 py-12 relative overflow-hidden border-b-4 border-[#000080]">
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/30 mb-5 uppercase tracking-wide backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Available today &middot; Same-day service
          </div>
          <h1 className="text-[32px] sm:text-[40px] font-extrabold text-white leading-[1.05] mb-4 tracking-tight">
            Your car fixed on your driveway &mdash; no garage, no hassle
          </h1>
          <p className="text-[16px] text-[#FDF6EF] leading-relaxed mb-7 max-w-xl">
            {siteConfig.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 mb-6">
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex-1 sm:flex-initial bg-[#000080] hover:bg-[#00005C] text-white py-3.5 px-6 rounded-xl text-[15px] font-semibold transition-colors shadow-lg shadow-[#000080]/30"
            >
              Get a free quote
            </button>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center justify-center gap-2 bg-white hover:bg-[#FDF6EF] text-[#000080] px-6 py-3.5 rounded-xl text-[15px] font-semibold border border-white transition-colors"
            >
              <PhoneIcon color="#000080" size={15} />
              Call {siteConfig.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.phone.replace(/\D/g, "").replace(/^0/, "44")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5B] text-white px-6 py-3.5 rounded-xl text-[15px] font-semibold transition-colors shadow-lg shadow-[#25D366]/30"
            >
              <WhatsAppIcon color="#FFFFFF" size={16} />
              WhatsApp
            </a>
          </div>
          <div className="flex items-center gap-4 text-[#FDF6EF] text-[12px]">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} size={14} />)}
            </div>
            <span>5-star rated on Google</span>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <div className="px-5 py-4 flex gap-2 overflow-x-auto bg-[#FDF6EF] border-b border-[#FAE4CE]">
        {siteConfig.trustBadges.map((badge, i) => (
          <div
            key={i}
            className="flex-shrink-0 flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-lg text-xs font-medium text-[#000080] whitespace-nowrap border border-[#F2C79A]"
          >
            <CheckIcon color="#B35500" size={13} />
            {badge}
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section className="px-5 py-10 max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="text-xs font-semibold text-[#994700] uppercase tracking-wider mb-2">Services</div>
          <h2 className="text-2xl font-bold text-[#000080] mb-2">Everything we fix, at your home</h2>
          <p className="text-sm text-slate-500">
            From urgent breakdowns to routine servicing &mdash; mobile mechanic service across High Wycombe and surrounding areas
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {siteConfig.services.map((svc, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-5 border border-[#FAE4CE] hover:border-[#CC7733] hover:shadow-sm transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FAE4CE] flex items-center justify-center mb-3">
                <ToolIcon size={18} color="#000080" />
              </div>
              <div className="text-[15px] font-semibold text-[#000080] mb-1.5">
                {svc.title}
              </div>
              <div className="text-[13px] text-slate-600 leading-relaxed mb-2">
                {svc.desc}
              </div>
              {svc.priceFrom && (
                <div className="text-[12px] font-semibold text-[#994700]">
                  From &pound;{svc.priceFrom}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 py-10 bg-[#000080] text-white border-y-4 border-[#CC7733]">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 text-center">
            <div className="text-xs font-semibold text-[#E0A268] uppercase tracking-wider mb-2">How it works</div>
            <h2 className="text-2xl font-bold mb-2">Three steps, no workshop visit</h2>
            <p className="text-sm text-[#FAE4CE]/70">Most repairs completed same or next day</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {siteConfig.howItWorks.map((step, i) => (
              <div key={i} className="relative bg-white/[0.06] rounded-xl p-5 border border-[#CC7733]/30">
                <div className="text-[#E0A268] text-4xl font-extrabold mb-2 opacity-90">
                  0{i + 1}
                </div>
                <div className="text-[15px] font-semibold mb-1.5">{step.title}</div>
                <div className="text-[13px] text-[#FAE4CE]/70 leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-5 py-10 bg-[#FDF6EF] max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="text-xs font-semibold text-[#994700] uppercase tracking-wider mb-2">Reviews</div>
          <h2 className="text-2xl font-bold text-[#000080] mb-2">Customers who trust us</h2>
          <p className="text-sm text-slate-500">5.0 average rating on Google</p>
        </div>
        <div className="space-y-3">
          {siteConfig.reviews.map((review, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-5 border border-[#FAE4CE]"
            >
              <div className="flex gap-0.5 mb-2.5">
                {Array.from({ length: review.stars }).map((_, j) => <StarIcon key={j} />)}
              </div>
              <p className="text-[14px] text-slate-700 leading-relaxed italic mb-3">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FAE4CE] flex items-center justify-center text-[12px] font-bold text-[#000080]">
                  {review.name[0]}
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-[#000080]">
                    {review.name}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {review.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" className="px-5 py-10 max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="text-xs font-semibold text-[#994700] uppercase tracking-wider mb-2">Get in touch</div>
          <h2 className="text-2xl font-bold text-[#000080] mb-2">Book a free quote</h2>
          <p className="text-sm text-slate-500">
            Tell us your vehicle and the issue &mdash; we&rsquo;ll get back to you within 30 minutes during business hours
          </p>
        </div>

        {formState === "sent" ? (
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <CheckIcon color="#16A34A" size={28} />
            </div>
            <div className="text-lg font-bold text-green-900 mb-1">
              Enquiry received!
            </div>
            <div className="text-sm text-green-800">
              Cam will call you back within 30 minutes. For urgent issues, call {siteConfig.phone} directly.
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#FDF6EF] rounded-2xl p-5 sm:p-6 border border-[#FAE4CE]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-[13px] font-medium text-[#000080] mb-1.5">
                  Your name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. James Smith"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#F2C79A] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#B35500] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#000080] mb-1.5">
                  Phone number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="e.g. 07700 900123"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#F2C79A] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#B35500] focus:border-transparent"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-[13px] font-medium text-[#000080] mb-1.5">
                  Email <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@email.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#F2C79A] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#B35500] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#000080] mb-1.5">
                  Vehicle reg <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.vehicleReg}
                  onChange={(e) => setFormData((p) => ({ ...p, vehicleReg: e.target.value.toUpperCase() }))}
                  placeholder="e.g. AB12 CDE"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#F2C79A] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#B35500] focus:border-transparent uppercase"
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="block text-[13px] font-medium text-[#000080] mb-1.5">
                What service do you need? *
              </label>
              <select
                required
                value={formData.service}
                onChange={(e) => setFormData((p) => ({ ...p, service: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#F2C79A] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#B35500] focus:border-transparent"
              >
                <option value="">Select a service...</option>
                <option value="diagnostic">Diagnostic &mdash; not sure what&apos;s wrong</option>
                <option value="breakdown">Breakdown / Won&apos;t start</option>
                <option value="service">Service / MOT prep</option>
                <option value="brakes">Brakes</option>
                <option value="battery">Battery</option>
                <option value="engine">Engine issue</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div className="mb-5">
              <label className="block text-[13px] font-medium text-[#000080] mb-1.5">
                Describe the issue *
              </label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                placeholder="e.g. Car won't start, makes a clicking noise when I turn the key. Been happening since Monday."
                rows={4}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#F2C79A] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#B35500] focus:border-transparent resize-y"
              />
            </div>
            <button
              type="submit"
              disabled={formState === "sending" || !formData.name || !formData.phone || !formData.message}
              className="w-full bg-[#000080] hover:bg-[#00005C] disabled:bg-slate-400 text-white py-3.5 rounded-xl text-[15px] font-semibold transition-colors shadow-lg shadow-[#000080]/20"
            >
              {formState === "sending" ? "Sending..." : "Send enquiry"}
            </button>
            <p className="text-[11px] text-slate-500 text-center mt-3">
              <ShieldIcon size={12} color="#64748B" /> We never share your details. Response within 30 mins during business hours.
            </p>
          </form>
        )}
      </section>

      {/* SERVICE AREA */}
      <section className="px-5 py-10 bg-[#000080] text-white border-t-4 border-[#CC7733]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <MapPinIcon size={20} color="#E0A268" />
            <h2 className="text-xl font-bold">Where we cover</h2>
          </div>
          <p className="text-sm text-[#FAE4CE]/70 mb-5">
            Mobile mechanic service across High Wycombe and surrounding Buckinghamshire
          </p>
          <div className="flex flex-wrap gap-1.5">
            {siteConfig.areas.map((area, i) => (
              <span
                key={i}
                className="bg-white/[0.08] border border-[#CC7733]/30 px-3 py-1.5 rounded-full text-[12px] text-[#FDF6EF] font-medium"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="text-xs text-[#FAE4CE]/60 mt-4">
            Not sure if we cover your area? Give Cam a call &mdash; we travel further for larger jobs.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#000080] px-5 py-8 text-[#FAE4CE]/70 border-t-2 border-[#CC7733]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#E0A268] to-[#B35500] flex items-center justify-center">
              <ToolIcon size={16} color="#000080" />
            </div>
            <div className="text-[15px] font-bold text-white">{siteConfig.businessName}</div>
          </div>
          <div className="text-[13px] leading-relaxed mb-5 space-y-1.5">
            <div className="flex items-center gap-2">
              <MapPinIcon size={13} color="#E0A268" />
              {siteConfig.address}
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon size={13} color="#E0A268" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-[#E0A268] transition-colors">
                {siteConfig.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon size={13} color="#E0A268" />
              {siteConfig.hours}
            </div>
          </div>
          <div className="border-t border-[#CC7733]/20 pt-4 flex flex-col sm:flex-row justify-between text-[11px] text-[#FAE4CE]/50 gap-1">
            <span>Fully insured &middot; Public liability cover</span>
            <span>&copy; 2026 {siteConfig.businessName}</span>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE CTA */}
      <div className="sticky bottom-0 bg-[#000080] px-4 py-3 flex justify-between items-center border-t-2 border-[#CC7733] sm:hidden z-40">
        <div>
          <div className="text-[11px] text-[#F2C79A]">Car trouble?</div>
          <div className="text-[13px] font-semibold text-white">Get help today</div>
        </div>
        <div className="flex gap-2">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 bg-[#CC7733] hover:bg-[#E0A268] text-[#000080] px-4 py-2.5 rounded-lg text-[13px] font-bold shadow-lg shadow-[#CC7733]/30"
          >
            <PhoneIcon color="#000080" size={13} />
            Call
          </a>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-white/[0.08] text-white px-4 py-2.5 rounded-lg text-[13px] font-medium border border-[#CC7733]/30"
          >
            Quote
          </button>
        </div>
      </div>
    </main>
  );
}