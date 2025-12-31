import React, { useState } from "react";
import {
  PlusCircle,
  Users,
  DollarSign,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import { Category } from "../types";
import { CATEGORIES } from "../constants";

const HostDashboard: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    location: "",
    title: "",
    description: "",
    category: "Adventure" as Category,
    price: 50,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // MVP behavior: simulate submission
    console.log("Host application submitted:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="w-24 h-24 mx-auto mb-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4">
          Application Submitted!
        </h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          Thanks for your interest in becoming a Roamio host.  
          Our team will review your experience and contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-xs font-black uppercase tracking-widest mb-6">
          <PlusCircle className="w-4 h-4" /> Become a Host
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
          Share Your Experience with Travelers
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Earn money by hosting unique experiences for people around the world.
          Roamio handles discovery, bookings, and payments.
        </p>
      </div>

      {/* Value Props */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-3xl border shadow-lg text-center">
          <Users className="w-8 h-8 mx-auto text-teal-600 mb-4" />
          <h3 className="font-black text-lg mb-2">Global Audience</h3>
          <p className="text-slate-500 text-sm">
            Reach travelers from all over the world.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border shadow-lg text-center">
          <DollarSign className="w-8 h-8 mx-auto text-teal-600 mb-4" />
          <h3 className="font-black text-lg mb-2">Earn Securely</h3>
          <p className="text-slate-500 text-sm">
            Get paid only after successful experiences.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border shadow-lg text-center">
          <ShieldCheck className="w-8 h-8 mx-auto text-teal-600 mb-4" />
          <h3 className="font-black text-lg mb-2">Trusted Platform</h3>
          <p className="text-slate-500 text-sm">
            We ensure safety, trust, and support.
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white p-10 rounded-[40px] border shadow-2xl space-y-8"
      >
        <h2 className="text-2xl font-black text-slate-900">
          Propose an Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            required
            placeholder="Your Name"
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            required
            type="email"
            placeholder="Email Address"
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            required
            placeholder="Location (City, Country)"
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold md:col-span-2"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />

          <input
            required
            placeholder="Experience Title"
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold md:col-span-2"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            required
            rows={4}
            placeholder="Describe your experience"
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-medium md:col-span-2"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <select
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value as Category })
            }
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <input
            type="number"
            min={10}
            placeholder="Price per person ($)"
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: parseInt(e.target.value) })
            }
          />
        </div>

        <button className="w-full py-5 bg-teal-600 text-white font-black text-lg rounded-3xl hover:bg-teal-700 transition">
          Submit for Review
        </button>
      </form>
    </div>
  );
};

export default HostDashboard;
