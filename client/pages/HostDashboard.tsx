import React, { useEffect, useState } from "react";
import {
  PlusCircle,
  Trash2,
  MapPin,
  DollarSign,
} from "lucide-react";
import { Category, Activity } from "../types";
import { CATEGORIES } from "../constants";
import {
  getMyActivities,
  addActivity,
  deleteActivity,
} from "../services/apiService";

const HostDashboard: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    category: "Adventure" as Category,
    price: 50,
    images: [] as string[],
    host: {
      name: "You",
      avatar: "",
      description: "Local experience host",
    },
  });

  /* ---------------- LOAD HOST ACTIVITIES ---------------- */

  const loadActivities = async () => {
    try {
      const data = await getMyActivities();
      setActivities(data);
    } catch (err) {
      console.error("Failed to load host activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();
  }, []);

  /* ---------------- CREATE ACTIVITY ---------------- */

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await addActivity(form);
      setForm({
        title: "",
        description: "",
        location: "",
        category: "Adventure",
        price: 50,
        images: [],
        host: {
          name: "You",
          avatar: "",
          description: "Local experience host",
        },
      });
      loadActivities();
    } catch {
      alert("Failed to create activity");
    }
  };

  /* ---------------- DELETE ACTIVITY ---------------- */

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this activity?")) return;
    await deleteActivity(id);
    loadActivities();
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-xs font-black uppercase tracking-widest mb-6">
          <PlusCircle className="w-4 h-4" /> Host Dashboard
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-3">
          Manage Your Experiences
        </h1>
        <p className="text-slate-500">
          Create and manage activities travelers can book.
        </p>
      </div>

      {/* Create Activity */}
      <form
        onSubmit={handleCreate}
        className="bg-white p-10 rounded-[40px] border shadow-xl space-y-6 mb-16"
      >
        <h2 className="text-2xl font-black">Create New Activity</h2>

        <input
          required
          placeholder="Experience Title"
          className="w-full px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          required
          rows={4}
          placeholder="Describe the experience"
          className="w-full px-5 py-4 bg-slate-50 border rounded-2xl"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          required
          placeholder="Location (City, Country)"
          className="w-full px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            className="px-5 py-4 bg-slate-50 border rounded-2xl font-bold"
            placeholder="Price per person ($)"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
          />
        </div>

        <button className="w-full py-5 bg-teal-600 text-white font-black text-lg rounded-3xl hover:bg-teal-700 transition">
          Publish Activity
        </button>
      </form>

      {/* My Activities */}
      <div>
        <h2 className="text-3xl font-black mb-6">My Activities</h2>

        {loading && <p>Loading...</p>}

        {!loading && activities.length === 0 && (
          <p className="text-slate-500">No activities created yet.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activities.map((a) => (
            <div
              key={a.id}
              className="bg-white p-6 rounded-3xl border shadow-lg"
            >
              <h3 className="font-black text-xl mb-2">{a.title}</h3>

              <div className="text-sm text-slate-500 space-y-1 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {a.location}
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> ${a.price}
                </div>
              </div>

              <button
                onClick={() => handleDelete(a.id)}
                className="flex items-center gap-2 text-red-600 font-bold text-sm hover:underline"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HostDashboard;
