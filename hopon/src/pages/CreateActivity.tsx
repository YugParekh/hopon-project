import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import toast from "react-hot-toast";
import { createActivity } from "../services/activityService";

export default function CreateActivity() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Outdoor");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [maxPeople, setMaxPeople] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [price, setPrice] = useState("");

  // Validation
  const validateStep1 = () => {
    if (!title || !description) {
      toast.error("Title and description are required");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!location || !date || !time) {
      toast.error("Location, date and time are required");
      return false;
    }
    return true;
  };

  // CREATE ACTIVITY (REAL BACKEND)
  const handleCreate = async () => {
    if (!maxPeople) {
      toast.error("Please enter max participants");
      return;
    }

    if (isPaid && !price) {
      toast.error("Please enter price");
      return;
    }

    try {
      await createActivity({
        title,
        description,
        category,
        location: {
          name: location,
          lat: null,
          lng: null,
        },
        date,
        time,
        maxParticipants: Number(maxPeople),
        priceINR: isPaid ? Number(price) : 0,
      });

      toast.success("Activity created 🚀");
      navigate("/feed");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create activity");
    }
  };

  return (
    <>
      <Navbar />

      <div className="pt-32 px-6 max-w-3xl mx-auto text-white">
        <h2 className="text-3xl font-semibold mb-8">Create Activity</h2>

        {/* Progress */}
        <div className="flex gap-3 mb-10">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full ${
                step >= s ? "bg-accent" : "bg-white/10"
              }`}
            />
          ))}
        </div>

        <Card>
          {step === 1 && (
            <div className="space-y-5">
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                placeholder="Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white resize-none"
                placeholder="Description *"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <select
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Outdoor</option>
                <option>Social</option>
                <option>Creative</option>
                <option>Fitness</option>
                <option>Tech</option>
                <option>Travel</option>
                <option>Party</option>
              </select>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                placeholder="Location *"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />

              <input
                type="date"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <input
                type="time"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <input
                type="number"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                placeholder="Max Participants *"
                value={maxPeople}
                onChange={(e) => setMaxPeople(e.target.value)}
              />

              <div className="flex justify-between p-4 bg-white/5 rounded-xl">
                <span>Paid event?</span>
                <button
                  onClick={() => setIsPaid(!isPaid)}
                  className={`px-4 py-2 rounded-full ${
                    isPaid ? "bg-accent" : "bg-white/10"
                  }`}
                >
                  {isPaid ? "Paid 💰" : "Free 🎉"}
                </button>
              </div>

              {isPaid && (
                <input
                  type="number"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                  placeholder="Price (₹)"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              )}
            </div>
          )}

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <Button variant="secondary" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}

            {step < 3 && (
              <Button
                onClick={() => {
                  if (step === 1 && !validateStep1()) return;
                  if (step === 2 && !validateStep2()) return;
                  setStep(step + 1);
                }}
              >
                Next
              </Button>
            )}

            {step === 3 && <Button onClick={handleCreate}>Create</Button>}
          </div>
        </Card>
      </div>

      <MobileBottomNav />
    </>
  );
}
