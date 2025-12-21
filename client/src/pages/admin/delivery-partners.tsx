import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Plus, Search, Filter, Eye, Trash2, Lock, Unlock, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DeliveryPartnersPage() {
  const [, setLocation] = useLocation();
  const [drivers, setDrivers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterZone, setFilterZone] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    fetchDrivers();
  }, [filterZone, filterStatus]);

  const fetchDrivers = async () => {
    try {
      const params = new URLSearchParams();
      if (filterZone !== "all") params.append("zone", filterZone);
      if (filterStatus !== "all") params.append("status", filterStatus);

      const res = await fetch(`/api/admin/delivery-partners?${params}`);
      const data = await res.json();
      setDrivers(data.drivers || []);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDrivers = drivers.filter((d) =>
    d.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.phone.includes(searchQuery)
  );

  const zones = ["Bandra", "Santacruz", "Andheri", "Dadar", "Colaba"];
  const statuses = ["active", "pending_verification", "blocked", "suspended"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Delivery Partners
          </h1>
          <p className="text-gray-400">Manage delivery drivers and assignments</p>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto mb-6 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <Button
            onClick={() => setLocation("/admin/delivery-partners/create")}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Driver
          </Button>
          
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-black/30 border-cyan-400/20"
              />
            </div>

            <select
              value={filterZone}
              onChange={(e) => setFilterZone(e.target.value)}
              className="px-4 bg-black/30 border border-cyan-400/20 rounded-lg text-white"
            >
              <option value="all">All Zones</option>
              {zones.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 bg-black/30 border border-cyan-400/20 rounded-lg text-white"
            >
              <option value="all">All Status</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-black/40 border border-cyan-400/20 rounded-2xl overflow-hidden"
        >
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : filteredDrivers.length === 0 ? (
            <div className="p-8 text-center text-gray-400">No drivers found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-cyan-400/10 bg-cyan-400/5">
                    <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Phone</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Zone</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Vehicle</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Verified</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDrivers.map((driver) => (
                    <tr key={driver.id} className="border-b border-cyan-400/10 hover:bg-cyan-400/5">
                      <td className="px-6 py-4">{driver.fullName}</td>
                      <td className="px-6 py-4">{driver.phone}</td>
                      <td className="px-6 py-4">{driver.zone}</td>
                      <td className="px-6 py-4">{driver.vehicleType}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            driver.status === "active"
                              ? "bg-green-500/20 text-green-300"
                              : driver.status === "blocked"
                              ? "bg-red-500/20 text-red-300"
                              : "bg-yellow-500/20 text-yellow-300"
                          }`}
                        >
                          {driver.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {driver.verified ? (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-yellow-400" />
                        )}
                      </td>
                      <td className="px-6 py-4 space-x-2">
                        <button
                          onClick={() => setLocation(`/admin/delivery-partners/${driver.id}`)}
                          className="p-2 hover:bg-cyan-500/20 rounded transition"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleBlockToggle(driver.id, driver.status)}
                          className="p-2 hover:bg-red-500/20 rounded transition"
                          title="Block/Unblock"
                        >
                          {driver.status === "blocked" ? (
                            <Unlock className="w-4 h-4" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );

  async function handleBlockToggle(driverId: string, currentStatus: string) {
    try {
      const action = currentStatus === "blocked" ? "unblock" : "block";
      const res = await fetch(`/api/admin/delivery-partners/${driverId}/block`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, reason: "Admin action" }),
      });

      if (res.ok) {
        fetchDrivers();
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }
}
