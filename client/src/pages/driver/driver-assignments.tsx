import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { MapPin, Phone, Package, Clock, CheckCircle2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DriverAssignmentsPage() {
  const [, setLocation] = useLocation();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("driverToken");
      if (!token) {
        setLocation("/driver/login");
        return;
      }

      const [profileRes, assignmentsRes] = await Promise.all([
        fetch("/api/driver/me", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/driver/assignments", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (profileRes.status === 403 || assignmentsRes.status === 403) {
        setError("Account blocked. Please contact support.");
        return;
      }

      if (!profileRes.ok || !assignmentsRes.ok) throw new Error("Failed to fetch data");

      const [profileData, assignmentsData] = await Promise.all([
        profileRes.json(),
        assignmentsRes.json(),
      ]);

      setProfile(profileData.driver);
      setAssignments(assignmentsData.assignments || []);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("driverToken");
    setLocation("/driver/login");
  };

  const handleAssignmentClick = (assignmentId: string) => {
    setLocation(`/driver/assignments/${assignmentId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-blue-500/20 text-blue-300";
      case "completed":
        return "bg-green-500/20 text-green-300";
      case "declined":
        return "bg-red-500/20 text-red-300";
      default:
        return "bg-yellow-500/20 text-yellow-300";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto mb-4"></div>
          <p>Loading your assignments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white">
      {/* Header */}
      <div className="bg-black/40 border-b border-cyan-400/20 p-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">
              {profile?.fullName || "Delivery Partner"}
            </h1>
            <p className="text-gray-400 text-sm">{assignments.length} deliveries for today</p>
          </div>
          <Button
            onClick={handleLogout}
            className="bg-red-500/20 border border-red-400/20 hover:bg-red-500/30"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 bg-red-500/20 border border-red-400/20 rounded-lg text-red-300"
          >
            {error}
          </motion.div>
        )}

        {assignments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <Package className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">No assignments yet</h2>
            <p className="text-gray-400">Check back soon for new delivery orders</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {assignments.map((assignment, idx) => (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => handleAssignmentClick(assignment.id)}
                className="bg-black/40 border border-cyan-400/20 rounded-xl p-6 hover:border-cyan-400/40 cursor-pointer transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-cyan-400 mb-1">
                      Order #{assignment.orderId?.slice(0, 8)}
                    </h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(assignment.status)}`}>
                      {assignment.status}
                    </span>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-cyan-400" />
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3">
                    <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="text-gray-400">Delivery Address</p>
                      <p className="text-white">123 Sample Street, Mumbai</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="text-gray-400">Time Window</p>
                      <p className="text-white">2:00 PM - 4:00 PM</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Package className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                    <div className="text-sm">
                      <p className="text-gray-400">Items</p>
                      <p className="text-white">2 packages</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                  View Details
                </Button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
