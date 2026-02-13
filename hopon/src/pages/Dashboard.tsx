import Navbar from "../components/layout/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import toast from "react-hot-toast";


const stats = [
  { label: "Total Activities", value: 12 },
  { label: "Total Participants", value: 86 },
  { label: "Avg Rating", value: 4.7 },
];

const pendingRequests = [
  {
    id: "1",
    activity: "Morning Hike",
    name: "Riya Sharma",
    bio: "Nature lover",
  },
  {
    id: "2",
    activity: "Photography Walk",
    name: "Aman Verma",
    bio: "Street photographer",
  },
];

export default function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="pt-32 px-6 max-w-6xl mx-auto text-white">
        <h2 className="text-3xl font-semibold mb-8">
          Host Dashboard
        </h2>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {stats.map((s) => (
            <Card key={s.label}>
              <p className="text-textSecondary text-sm">
                {s.label}
              </p>
              <p className="text-3xl font-semibold mt-2">
                {s.value}
              </p>
            </Card>
          ))}
        </div>

        {/* Pending Requests */}
        <h3 className="text-xl font-semibold mb-6">
          Pending Requests
        </h3>

        <div className="space-y-5">
          {pendingRequests.map((r) => (
            <Card key={r.id}>
              <div className="flex justify-between items-center gap-4">
                <div>
                  <p className="font-semibold">
                    {r.name}
                  </p>
                  <p className="text-textSecondary text-sm">
                    {r.bio}
                  </p>
                  <p className="text-textSecondary text-sm mt-1">
                    Requested to join: {r.activity}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
  variant="secondary"
  onClick={() => toast.error("Request declined")}
>
  Decline
</Button>

<Button
  onClick={() => toast.success("Request accepted")}
>
  Accept
</Button>

                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <MobileBottomNav />
    </>
  );
}
