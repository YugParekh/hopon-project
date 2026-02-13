import { Link } from "react-router-dom";

export default function ActivityCard({ activity }: any) {

  // 🔮 3D tilt handlers
  const handleMove = (e: any) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    card.style.transform = `
      rotateX(${-y / 18}deg)
      rotateY(${x / 18}deg)
      translateY(-6px)
    `;
  };

  const handleLeave = (e: any) => {
    e.currentTarget.style.transform =
      "rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  // 🔥 COMMERCIAL LOGIC
  const joinedCount = activity.joined?.split("/")[0] || 0;
  const maxCount = activity.joined?.split("/")[1] || 0;

  const isAlmostFull =
    Number(joinedCount) >= Number(maxCount) * 0.8;

  return (
    <Link to={`/activity/${activity.id}`}>
      <div
        className="card-3d card-glass cursor-pointer text-white overflow-hidden"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >

        {/* 🔥 HERO TOP (COMMERCIAL STYLE) */}
        <div className="relative h-36 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500">

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Category badge */}
          <span className="absolute top-3 left-3 px-3 py-1 text-xs rounded-full bg-black/30 backdrop-blur">
            {activity.category}
          </span>

          {/* Price badge */}
          <span className="absolute top-3 right-3 px-3 py-1 text-xs rounded-full bg-white/20 backdrop-blur">
            {activity.priceINR && activity.priceINR > 0
              ? `₹${activity.priceINR}`
              : "FREE"}
          </span>
        </div>

        {/* 🔥 CONTENT */}
        <div className="p-5">

          {/* Title */}
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">
            {activity.title}
          </h3>

          {/* Info */}
          <p className="text-sm text-white/70">
            📍 {activity.location}
          </p>

          <p className="text-sm text-white/70">
            🗓 {activity.date}
          </p>

          {/* Capacity indicator */}
          <div className="mt-3 text-xs">
            {isAlmostFull ? (
              <span className="text-red-400">
                🔴 Almost Full
              </span>
            ) : (
              <span className="text-green-400">
                🟢 Spots Available
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="mt-5 flex justify-between items-center">

            <span className="text-sm text-white/60">
              👥 {activity.joined}
            </span>

            <div className="flex gap-2">

              {/* View Button */}
              <button className="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 transition">
                View
              </button>

              {/* Join Button (future backend) */}
              <button className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 hover:scale-95 transition">
                Join
              </button>

            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
