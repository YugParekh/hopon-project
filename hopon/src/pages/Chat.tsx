import Navbar from "../components/layout/Navbar";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { from: "host", text: "Welcome to the hike group 🚀" },
    { from: "me", text: "Excited to join!" },
  ]);

  const [input, setInput] = useState("");

  return (
    <>
      <Navbar />

      <div className="pt-28 px-6 min-h-screen app-bg
 scanlines text-white">
        <div className="max-w-3xl mx-auto glass-card p-6 flex flex-col h-[70vh]">

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-xs px-4 py-2 rounded-xl ${
                  m.from === "me"
                    ? "ml-auto bg-indigo-500/30 border border-indigo-400"
                    : "bg-white/10"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="mt-4 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-black/40 border border-white/20 rounded-xl px-4 py-3 focus:outline-none"
              placeholder="Type message..."
            />
            <button
              onClick={() => {
                if (!input) return;
                setMessages([...messages, { from: "me", text: input }]);
                setInput("");
              }}
              className="btn-shimmer px-6 rounded-xl font-bold"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      <MobileBottomNav />
    </>
  );
}
