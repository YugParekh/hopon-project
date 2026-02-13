import Navbar from "../components/layout/Navbar";
import ActivityCard from "../components/activity/ActivityCard";
import SearchBar from "../components/common/SearchBar";
import FilterPills from "../components/activity/FilterPills";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import SkeletonCard from "../components/common/SkeletonCard";
import EmptyState from "../components/common/EmptyState";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getActivities } from "../services/activityService";

export default function Feed() {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    getActivities()
      .then((data) => {
        setActivities(data);
      })
      .catch(() => {
        toast.error("Failed to load activities");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="pt-32 px-6 max-w-7xl mx-auto bg-[var(--app-bg)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <h2 className="text-3xl font-semibold">
            Discover Adventures
          </h2>

          <SearchBar />
        </div>

        <FilterPills />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {/* LOADING */}
          {loading &&
            Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}

          {/* EMPTY */}
          {!loading && activities.length === 0 && (
            <EmptyState
              title="No adventures found"
              message="Try adjusting your filters or create a new activity."
              actionText="Create Activity"
              onAction={() => (window.location.href = "/create")}
            />
          )}

          {/* DATA */}
          {!loading &&
            activities.map((a) => (
              <ActivityCard
                key={a._id}
                activity={{
                  id: a._id,
                  title: a.title,
                  category: a.category,
                  location: a.location?.name,
                  date: a.date,
                  joined: `${a.participants?.length || 0}/${a.maxParticipants}`,
                }}
              />
            ))}
        </div>
      </div>

      <MobileBottomNav />
    </>
  );
}
