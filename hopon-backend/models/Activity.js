const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },

    description: { type: String, required: true },

    category: {
      type: String,
      enum: ["Outdoor", "Social", "Creative", "Fitness", "Party"],
      required: true,
    },

    location: {
      name: { type: String, required: true },
      lat: Number,
      lng: Number,
    },

    date: { type: Date, required: true },

    time: { type: String, required: true },

    maxParticipants: { type: Number, required: true },

    priceINR: { type: Number, default: 0 },

    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    participants: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ],

    // 🔥 NEW JOIN REQUEST SYSTEM
    joinRequests: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },

        status: {
          type: String,
          enum: ["pending", "accepted", "rejected"],
          default: "pending",
        },

        requestedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    status: {
      type: String,
      enum: ["active", "full", "cancelled"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);
