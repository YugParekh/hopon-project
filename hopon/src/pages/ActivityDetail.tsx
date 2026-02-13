import { useParams, Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import SkeletonCard from "../components/common/SkeletonCard";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

export default function ActivityDetail() {

  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [activity, setActivity] = useState<any>(null);
  const [requestStatus, setRequestStatus] = useState("none");

  /*
  ==============================
  FETCH ACTIVITY FROM BACKEND
  ==============================
  */

  useEffect(() => {

    const fetchActivity = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:5001/api/activities/${id}`,
          {
            headers:{
              Authorization:`Bearer ${token}`
            }
          }
        );

        setActivity(res.data);
        setRequestStatus(res.data.myRequestStatus);

      } catch(err) {

        console.log(err);
        toast.error("Failed to load activity");

      } finally {

        setLoading(false);

      }

    };

    fetchActivity();

  },[id]);



  /*
  ==============================
  SEND JOIN REQUEST
  ==============================
  */

  const sendJoinRequest = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5001/api/activities/${id}/request`,
        {},
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      setRequestStatus("pending");

      toast.success("Join request sent!");

    } catch(err:any) {

      toast.error(err.response?.data?.message || "Error sending request");

    }

  };


  /*
  ==============================
  RENDER
  ==============================
  */

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="relative pt-32 pb-32 bg-hero bg-[var(--app-bg)] overflow-hidden">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[600px] h-[600px] bg-glow blur-[140px] top-[-300px] left-[-300px] opacity-60" />
          <div className="absolute w-[600px] h-[600px] bg-glow blur-[140px] bottom-[-300px] right-[-300px] opacity-60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">

          <Link to="/feed" className="text-sm text-textSecondary hover:text-white">
            ← Back
          </Link>

          {!loading && activity && (
            <>
              <h1 className="text-4xl md:text-5xl font-bold mt-4">
                {activity.title}
              </h1>

              <p className="text-accent mt-2">
                {activity.category}
              </p>
            </>
          )}

        </div>

      </div>


      {/* CONTENT */}
      <div className="px-6 relative z-20 -mt-24">

        <div className="max-w-5xl mx-auto">

          {loading ? (
            <SkeletonCard />
          ) : (
            <Card className="backdrop-blur-xl">

              <div className="grid md:grid-cols-3 gap-6">

                <div>
                  <p className="text-textSecondary text-sm">Host</p>
                  <p className="font-semibold">
                    {activity.host?.name}
                  </p>
                </div>

                <div>
                  <p className="text-textSecondary text-sm">Date & Time</p>
                  <p className="font-semibold">
                    {new Date(activity.date).toLocaleDateString()} - {activity.time}
                  </p>
                </div>

                <div>
                  <p className="text-textSecondary text-sm">Participants</p>
                  <p className="font-semibold">
                    {activity.participants?.length || 0} / {activity.maxParticipants}
                  </p>
                </div>

              </div>


              <div className="mt-6">
                <p className="text-textSecondary text-sm">Location</p>
                <p className="font-semibold">
                  {activity.location?.name}
                </p>
              </div>


              <div className="mt-6">
                <p className="text-textSecondary text-sm">Description</p>
                <p className="mt-2">
                  {activity.description}
                </p>
              </div>


              {/* CTA */}
              <div className="mt-8 space-y-4">

                <Button
                  className="w-full"
                  onClick={sendJoinRequest}
                  disabled={requestStatus !== "none"}
                >

                  {requestStatus === "none" && "Request to Join"}
                  {requestStatus === "pending" && "Request Sent ⏳"}
                  {requestStatus === "accepted" && "Accepted ✅"}
                  {requestStatus === "rejected" && "Rejected ❌"}

                </Button>

                <Link to={`/activity/${activity._id}/chat`}>
                  <Button variant="secondary" className="w-full">
                    Open Chat
                  </Button>
                </Link>

              </div>

            </Card>
          )}

        </div>

      </div>

      <MobileBottomNav />

    </>
  );

}
