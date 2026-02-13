import Navbar from "../components/layout/Navbar";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import { motion } from "framer-motion";
import me from "../assets/me-hologram.png";
import { useState } from "react";
import EditProfileModal from "../components/profile/EditProfileModal";

export default function Profile() {
  const user = {
    name: "Yug Parekh",
    bio: "Explorer • Builder • Future Founder 🚀",
    avatar: me,
    rating: 4.9,
  };

  const [open, setOpen] = useState(false);

  return (
    <>
      <Navbar />

      <div className="pt-32 px-6 min-h-screen app-bg
bg-[var(--app-bg)] relative overflow-hidden scanlines">
        <div className="max-w-4xl mx-auto flex flex-col items-center">

          {/* 🔮 HOLOGRAM AVATAR */}
          <motion.div
            className="relative hologram-wrapper mb-8"
            whileHover={{ rotateY: 12, rotateX: -8 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            {/* Glow Ring */}
            <div className="absolute inset-0 rounded-full hologram-ring" />

            {/* Scan Line */}
            <div className="absolute inset-0 rounded-full hologram-scan" />

            {/* Avatar */}
            <img
              src={user.avatar}
              alt="avatar"
              className="w-40 h-40 rounded-full object-cover hologram-avatar"
            />
          </motion.div>

          {/* Name + Bio */}
          <h2 className="text-3xl font-bold gradient-text">
            {user.name}
          </h2>

          <p className="text-textSecondary mt-2 text-center max-w-md">
            {user.bio}
          </p>

          {/* Rating */}
          <div className="mt-4 px-6 py-2 rounded-full bg-white/10 backdrop-blur text-sm">
            ⭐ {user.rating} Rating
          </div>

          {/* 🔥 EDIT PROFILE BUTTON */}
          <button
            onClick={() => setOpen(true)}
            className="mt-6 px-8 py-3 rounded-xl btn-shimmer font-semibold hover:scale-[1.05] transition"
          >
            Edit Profile
          </button>

          {/* Info Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mt-12 w-full max-w-3xl">
            {[
              { label: "Hosted", value: 12 },
              { label: "Joined", value: 34 },
              { label: "Reviews", value: 18 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-card p-6 text-center hover:scale-[1.05] transition"
              >
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-textSecondary mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🧬 EDIT PROFILE MODAL */}
      {open && <EditProfileModal onClose={() => setOpen(false)} />}

      <MobileBottomNav />
    </>
  );
}
