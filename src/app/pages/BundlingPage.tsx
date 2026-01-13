import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Package, Calendar, ExternalLink, Trash2, X, MessageSquare } from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
  date: string;
  jobLink: string;
  rejectionReason?: string;
}

type FilterStatus = "All" | "Applied" | "Interview" | "Offer" | "Rejected";
type SortOrder = "asc" | "desc" | null;

export default function BundlingPage() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  
  // Modal state for rejection reason
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [currentAppId, setCurrentAppId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  
  // Form state
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    status: "Applied" as JobApplication["status"],
    date: "",
    jobLink: ""
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("jobApplications");
    if (saved) {
      setApplications(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever applications change
  useEffect(() => {
    localStorage.setItem("jobApplications", JSON.stringify(applications));
  }, [applications]);

  // Add new application
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.company || !formData.role || !formData.location || !formData.date) {
      alert("Please fill in all required fields");
      return;
    }

    const newApplication: JobApplication = {
      id: Date.now().toString(),
      ...formData
    };

    setApplications([...applications, newApplication]);
    
    // Reset form
    setFormData({
      company: "",
      role: "",
      location: "",
      status: "Applied",
      date: "",
      jobLink: ""
    });
  };

  // Update status
  const handleStatusUpdate = (id: string, newStatus: JobApplication["status"]) => {
    const currentApp = applications.find(app => app.id === id);
    
    // If changing to Rejected, show modal for reason
    if (newStatus === "Rejected" && currentApp?.status !== "Rejected") {
      setCurrentAppId(id);
      setRejectionReason(currentApp?.rejectionReason || "");
      setShowReasonModal(true);
      return;
    }
    
    // If changing from Rejected to something else, clear rejection reason
    if (currentApp?.status === "Rejected" && newStatus !== "Rejected") {
      setApplications(applications.map(app => 
        app.id === id ? { ...app, status: newStatus, rejectionReason: undefined } : app
      ));
      return;
    }
    
    // Normal status update
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  // Save rejection reason
  const handleSaveRejection = () => {
    if (!rejectionReason.trim()) {
      alert("Please provide a reason for rejection");
      return;
    }
    
    setApplications(applications.map(app => 
      app.id === currentAppId ? { ...app, status: "Rejected", rejectionReason } : app
    ));
    
    // Close modal and reset
    setShowReasonModal(false);
    setCurrentAppId(null);
    setRejectionReason("");
  };

  // Edit rejection reason
  const handleEditReason = (id: string, currentReason: string) => {
    setCurrentAppId(id);
    setRejectionReason(currentReason);
    setShowReasonModal(true);
  };

  // Update date
  const handleDateUpdate = (id: string, newDate: string) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, date: newDate } : app
    ));
  };

  // Delete application
  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      setApplications(applications.filter(app => app.id !== id));
    }
  };

  // Filter applications
  const filteredApplications = applications.filter(app => 
    filterStatus === "All" ? true : app.status === filterStatus
  );

  // Sort applications
  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortOrder === null) return 0;
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
  });

  const statusColors = {
    Applied: "bg-blue-100 text-blue-800 border-blue-200",
    Interview: "bg-purple-100 text-purple-800 border-purple-200",
    Offer: "bg-green-100 text-green-800 border-green-200",
    Rejected: "bg-red-100 text-red-800 border-red-200"
  };

  const filterButtonColors = {
    All: "bg-gray-800 hover:bg-gray-900",
    Applied: "bg-blue-600 hover:bg-blue-700",
    Interview: "bg-purple-600 hover:bg-purple-700",
    Offer: "bg-green-600 hover:bg-green-700",
    Rejected: "bg-red-600 hover:bg-red-700"
  };

  return (
    <div className="size-full overflow-y-auto bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100">
      <div className="min-h-full p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <Package className="size-8 text-amber-600" />
              <h1 className="text-4xl font-bold text-black">Job Application Tracker</h1>
            </div>
            <p className="text-gray-700 ml-11">Track and manage your job applications in one place</p>
          </motion.div>

          {/* Add New Application Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl shadow-lg border-2 border-amber-200 p-6">
              <h2 className="text-2xl font-bold text-black mb-6">Add New Application</h2>
              
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80 backdrop-blur-sm"
                  />
                  <input
                    type="text"
                    placeholder="Job Role"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80 backdrop-blur-sm"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80 backdrop-blur-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as JobApplication["status"] })}
                    className="px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80 backdrop-blur-sm"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80 backdrop-blur-sm"
                  />
                  
                  <input
                    type="url"
                    placeholder="Job Link (optional)"
                    value={formData.jobLink}
                    onChange={(e) => setFormData({ ...formData, jobLink: e.target.value })}
                    className="px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80 backdrop-blur-sm"
                  />
                </div>

                <Button
                  type="submit"
                  className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Add Application
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Applications Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl shadow-lg border-2 border-amber-200 p-6">
              <h2 className="text-2xl font-bold text-black mb-6">My Applications</h2>
              
              {/* Filters and Sort */}
              <div className="mb-6 flex flex-wrap gap-3">
                {(["All", "Applied", "Interview", "Offer", "Rejected"] as FilterStatus[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-lg font-medium text-white transition-all ${
                      filterStatus === status 
                        ? filterButtonColors[status] + " ring-2 ring-offset-2 ring-amber-400" 
                        : "bg-gray-400 hover:bg-gray-500"
                    }`}
                  >
                    {status}
                  </button>
                ))}
                
                <div className="flex gap-2 ml-auto">
                  <button
                    onClick={() => setSortOrder(sortOrder === "asc" ? null : "asc")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      sortOrder === "asc"
                        ? "bg-amber-600 text-white ring-2 ring-offset-2 ring-amber-400"
                        : "bg-amber-200 text-amber-900 hover:bg-amber-300"
                    }`}
                  >
                    Sort by Date ↑
                  </button>
                  <button
                    onClick={() => setSortOrder(sortOrder === "desc" ? null : "desc")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      sortOrder === "desc"
                        ? "bg-amber-600 text-white ring-2 ring-offset-2 ring-amber-400"
                        : "bg-amber-200 text-amber-900 hover:bg-amber-300"
                    }`}
                  >
                    Sort by Date ↓
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-amber-300">
                      <th className="text-left py-3 px-4 font-bold text-black">Company</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Role</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Location</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Status</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Date</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Link</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Reason</th>
                      <th className="text-left py-3 px-4 font-bold text-black">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedApplications.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-8 text-gray-500">
                          No applications found. Add your first application above!
                        </td>
                      </tr>
                    ) : (
                      sortedApplications.map((app) => (
                        <tr key={app.id} className="border-b border-amber-200 hover:bg-amber-50/50">
                          <td className="py-3 px-4 font-medium text-gray-900">{app.company}</td>
                          <td className="py-3 px-4 text-gray-700">{app.role}</td>
                          <td className="py-3 px-4 text-gray-700">{app.location}</td>
                          <td className="py-3 px-4">
                            <select
                              value={app.status}
                              onChange={(e) => handleStatusUpdate(app.id, e.target.value as JobApplication["status"])}
                              className={`px-3 py-1 rounded-lg border-2 font-medium ${statusColors[app.status]}`}
                            >
                              <option value="Applied">Applied</option>
                              <option value="Interview">Interview</option>
                              <option value="Offer">Offer</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <input
                                type="date"
                                value={app.date}
                                onChange={(e) => handleDateUpdate(app.id, e.target.value)}
                                className="px-2 py-1 rounded border-2 border-amber-200 focus:border-amber-400 focus:outline-none bg-white/80"
                              />
                              <Calendar className="size-4 text-amber-600" />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {app.jobLink && (
                              <a
                                href={app.jobLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                              >
                                View
                                <ExternalLink className="size-4" />
                              </a>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            {app.status === "Rejected" && (
                              <button
                                onClick={() => handleEditReason(app.id, app.rejectionReason || "")}
                                className="text-orange-600 hover:text-orange-800 font-medium flex items-center gap-1"
                                title={app.rejectionReason || "Add reason"}
                              >
                                <MessageSquare className="size-4" />
                                {app.rejectionReason ? "Edit" : "Add"}
                              </button>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDelete(app.id)}
                              className="text-red-600 hover:text-red-800 font-medium flex items-center gap-1"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              {applications.length > 0 && (
                <div className="mt-6 pt-4 border-t-2 border-amber-300">
                  <p className="text-sm text-gray-700">
                    Total Applications: <span className="font-bold text-black">{applications.length}</span>
                    {filterStatus !== "All" && (
                      <span className="ml-4">
                        Filtered: <span className="font-bold text-black">{sortedApplications.length}</span>
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Rejected Applications Section */}
          {applications.some(app => app.status === "Rejected") && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-lg border-2 border-red-200 p-6">
                <h2 className="text-2xl font-bold text-black mb-6 flex items-center gap-2">
                  <MessageSquare className="size-6 text-red-600" />
                  Rejection Reasons
                </h2>
                
                <div className="space-y-4">
                  {applications
                    .filter(app => app.status === "Rejected")
                    .map((app) => (
                      <div key={app.id} className="bg-white/80 rounded-lg p-4 border-2 border-red-200">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold text-gray-900">{app.company}</h3>
                            <p className="text-sm text-gray-600">{app.role} - {app.location}</p>
                            <p className="text-xs text-gray-500 mt-1">Rejected on: {app.date}</p>
                          </div>
                          <button
                            onClick={() => handleEditReason(app.id, app.rejectionReason || "")}
                            className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                          >
                            Edit Reason
                          </button>
                        </div>
                        <div className="mt-3 p-3 bg-red-50 rounded border border-red-200">
                          <p className="text-sm font-medium text-gray-700 mb-1">Reason:</p>
                          <p className="text-gray-800">
                            {app.rejectionReason || "No reason provided"}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Rejection Reason Modal */}
      <AnimatePresence>
        {showReasonModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => {
              setShowReasonModal(false);
              setCurrentAppId(null);
              setRejectionReason("");
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-black flex items-center gap-2">
                  <MessageSquare className="size-6 text-red-600" />
                  Rejection Reason
                </h3>
                <button
                  onClick={() => {
                    setShowReasonModal(false);
                    setCurrentAppId(null);
                    setRejectionReason("");
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="size-6" />
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">
                Please provide a reason for why this application was rejected. This will help you track patterns and improve future applications.
              </p>
              
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="e.g., Not a good cultural fit, Overqualified, Position filled, Salary expectations didn't match..."
                className="w-full px-4 py-3 rounded-lg border-2 border-red-200 focus:border-red-400 focus:outline-none bg-white min-h-32"
                autoFocus
              />
              
              <div className="flex gap-3 mt-6">
                <Button
                  onClick={handleSaveRejection}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
                >
                  Save Reason
                </Button>
                <Button
                  onClick={() => {
                    setShowReasonModal(false);
                    setCurrentAppId(null);
                    setRejectionReason("");
                  }}
                  variant="outline"
                  className="flex-1 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
