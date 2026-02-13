import { motion } from "framer-motion";

export default function EditProfileModal({ onClose }: any) {
  return (
    <motion.div
      className="fixed inset-0 bg-black/60 flex justify-end z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full sm:w-[400px] app-bg
 p-6 glass-card h-full"
        initial={{ x: 400 }}
        animate={{ x: 0 }}
        exit={{ x: 400 }}
      >
        <h3 className="text-xl font-bold gradient-text mb-6">
          Edit Profile
        </h3>

        <input
          className="w-full mb-4 p-3 rounded bg-black/40 border border-white/20 focus:outline-none"
          placeholder="Name"
        />

        <textarea
          className="w-full mb-4 p-3 rounded bg-black/40 border border-white/20 focus:outline-none"
          placeholder="Bio"
        />

        <button className="btn-shimmer w-full py-3 rounded-xl font-semibold">
          Save Changes
        </button>

        <button
          onClick={onClose}
          className="w-full mt-4 text-white/60 hover:text-white transition"
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  );
}
