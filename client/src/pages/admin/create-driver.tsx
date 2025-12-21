import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, Upload, Copy, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CreateDriverPage() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    aadhaarNumber: "",
    panNumber: "",
    dob: "",
    vehicleType: "bike",
    licenseNumber: "",
    address: "",
    zone: "Bandra",
  });

  const [credentials, setCredentials] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const zones = ["Bandra", "Santacruz", "Andheri", "Dadar", "Colaba"];
  const vehicles = ["bike", "car", "van"];

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/delivery-partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to create driver");

      const data = await res.json();
      setCredentials(data.credentials);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        aadhaarNumber: "",
        panNumber: "",
        dob: "",
        vehicleType: "bike",
        licenseNumber: "",
        address: "",
        zone: "Bandra",
      });
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white p-6">
      {/* Header */}
      <div className="max-w-2xl mx-auto mb-8">
        <motion.button
          onClick={() => setLocation("/admin/delivery-partners")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Drivers
        </motion.button>

        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          Create Delivery Partner
        </h1>
      </div>

      {/* Form */}
      {!credentials ? (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-black/40 border border-cyan-400/20 rounded-2xl p-8 space-y-6"
        >
          {error && (
            <div className="p-4 bg-red-500/20 border border-red-400/20 rounded-lg text-red-300">
              {error}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name *</label>
              <Input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g., Rohit Kumar"
                required
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone *</label>
              <Input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g., 9876543210"
                required
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="rohit@example.com"
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Date of Birth</label>
              <Input
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Aadhaar Number</label>
              <Input
                name="aadhaarNumber"
                value={formData.aadhaarNumber}
                onChange={handleChange}
                placeholder="XXXX-XXXX-XXXX"
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">PAN Number</label>
              <Input
                name="panNumber"
                value={formData.panNumber}
                onChange={handleChange}
                placeholder="XXXXX0000X"
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Full residential address..."
              className="w-full px-4 py-2 bg-black/30 border border-cyan-400/20 rounded-lg text-white placeholder-gray-500"
              rows={3}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Zone *</label>
              <select
                name="zone"
                value={formData.zone}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-black/30 border border-cyan-400/20 rounded-lg text-white"
              >
                {zones.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Vehicle Type *</label>
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-black/30 border border-cyan-400/20 rounded-lg text-white"
              >
                {vehicles.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">License Number</label>
              <Input
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                placeholder="MH-02-AB-1234"
                className="bg-black/30 border-cyan-400/20"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            >
              {loading ? "Creating..." : "Create Driver"}
            </Button>
            <Button
              type="button"
              onClick={() => setLocation("/admin/delivery-partners")}
              className="px-6 bg-black/30 border border-cyan-400/20 hover:bg-black/50"
            >
              Cancel
            </Button>
          </div>
        </motion.form>
      ) : (
        /* Credentials Display */
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto bg-black/40 border border-green-400/20 rounded-2xl p-8 text-center"
        >
          <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-green-400">Driver Account Created!</h2>

          <div className="bg-black/60 border border-cyan-400/20 rounded-lg p-6 mb-6 text-left space-y-4">
            <div>
              <p className="text-gray-400 text-sm mb-1">Username</p>
              <div className="flex gap-2 items-center">
                <code className="flex-1 bg-black/40 p-3 rounded border border-cyan-400/10 font-mono text-cyan-400">
                  {credentials.username}
                </code>
                <button
                  onClick={() => navigator.clipboard.writeText(credentials.username)}
                  className="p-3 hover:bg-cyan-500/20 rounded"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-1">Temporary Password</p>
              <div className="flex gap-2 items-center">
                <code className="flex-1 bg-black/40 p-3 rounded border border-cyan-400/10 font-mono text-red-400">
                  {credentials.tempPassword}
                </code>
                <button
                  onClick={() => navigator.clipboard.writeText(credentials.tempPassword)}
                  className="p-3 hover:bg-cyan-500/20 rounded"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            ⚠️ {credentials.message}. Driver account is in Pending Verification status until you verify their documents.
          </p>

          <div className="flex gap-4">
            <Button
              onClick={() => setLocation("/admin/delivery-partners")}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500"
            >
              Go to Drivers List
            </Button>
            <Button
              onClick={() => window.location.reload()}
              className="flex-1 bg-black/30 border border-cyan-400/20 hover:bg-black/50"
            >
              Create Another
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
