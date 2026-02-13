import Navbar from "../components/layout/Navbar";
import Card from "../components/common/Card";
import MobileBottomNav from "../components/layout/MobileBottomNav";


const notifications = [
  {
    id: "1",
    type: "join",
    message: "Alex Chen requested to join your hike",
    time: "2m ago",
  },
  {
    id: "2",
    type: "approved",
    message: "Your request was approved!",
    time: "1h ago",
  },
];

export default function Notifications() {
  return (
    <>
      <Navbar />

      <div className="pt-32 px-6 max-w-4xl mx-auto text-white">
        <h2 className="text-3xl font-semibold mb-8">
          Notifications
        </h2>

        <div className="space-y-5">
          {notifications.map((n) => (
            <Card key={n.id}>
              <p>{n.message}</p>
              <p className="text-sm text-textSecondary mt-1">
                {n.time}
              </p>
            </Card>
          ))}
        </div>
      </div>
      <MobileBottomNav />

    </>
  );
}
