
import React, { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  UserPlus,
  Search,
  Plus,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Phone,
  GraduationCap,
  MapPin,
} from "lucide-react";

import {
  getParents,
  createParent,
  deleteParentById,
} from "../services/parentService";

const ITEMS_PER_PAGE = 6;

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  relation: "Father",
  studentName: "",
  studentAdmissionNo: "",
  address: "",
};

const getStudentName = (parent) =>
  parent.studentName || parent.student?.name || "-";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "PA";

// Statistics card
function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

// Add parent modal
function ParentModal({ onClose, onSave, saving }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(form);
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Add New Parent
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter parent and student information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Parent Name
            </label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter parent name"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="parent@email.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Phone Number
              </label>
              <input
                required
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Relationship
            </label>
            <select
              name="relation"
              value={form.relation}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Father</option>
              <option>Mother</option>
              <option>Guardian</option>
              <option>Other</option>
            </select>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-800">
              Student Information
            </h3>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Student Name
                </label>
                <input
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Student Admission Number
                </label>
                <input
                  name="studentAdmissionNo"
                  value={form.studentAdmissionNo}
                  onChange={handleChange}
                  placeholder="Enter admission number"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Address
            </label>
            <textarea
              name="address"
              rows={2}
              value={form.address}
              onChange={handleChange}
              placeholder="Enter address"
              className={inputClass}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Parent"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Parent details modal
function ParentDetailsModal({ parent, onClose }) {
  const details = [
    ["Email", parent.email],
    ["Phone", parent.phone],
    ["Relationship", parent.relation || parent.relationship],
    ["Student", getStudentName(parent)],
    ["Admission Number", parent.studentAdmissionNo],
    ["Address", parent.address],
    ["Status", parent.status],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Parent Details
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-700">
            {getInitials(parent.name)}
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              {parent.name}
            </h3>
            <p className="text-sm text-slate-500">
              {parent.relation || parent.relationship || "Parent"}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {details.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-slate-100 pb-3"
            >
              <span className="text-sm text-slate-500">{label}</span>
              <span className="max-w-[60%] text-right text-sm font-medium text-slate-800">
                {value || "-"}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default function Parents() {
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [selectedParent, setSelectedParent] = useState(null);

  // Fetch parents
  const fetchParents = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getParents();

      if (!Array.isArray(data)) {
        throw new Error("Invalid parents response from server.");
      }

      setParents(data);
    } catch (err) {
      setError(err.message || "Unable to load parents.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParents();
  }, []);

  // Search and filter
  const filteredParents = useMemo(() => {
    return parents.filter((parent) => {
      const searchValue = search.toLowerCase();

      const matchesSearch = [
        parent.name,
        parent.email,
        parent.phone,
        getStudentName(parent),
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchValue)
      );

      const matchesStatus =
        statusFilter === "All Status" ||
        parent.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [parents, search, statusFilter]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredParents.length / ITEMS_PER_PAGE)
  );

  const paginatedParents = filteredParents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Statistics
  const activeCount = parents.filter(
    (parent) => parent.status === "Active"
  ).length;

  const inactiveCount = parents.filter(
    (parent) => parent.status === "Inactive"
  ).length;

  const stats = [
    {
      title: "Total Parents",
      value: parents.length,
      icon: Users,
      color: "bg-violet-100 text-violet-600",
    },
    {
      title: "Active Parents",
      value: activeCount,
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Inactive Parents",
      value: inactiveCount,
      icon: UserX,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Parent Records",
      value: parents.length,
      icon: UserPlus,
      color: "bg-blue-100 text-blue-600",
    },
  ];

  // Add parent
  const handleAddParent = async (form) => {
    try {
      setSaving(true);
      setError("");

      const newParent = {
        ...form,
        status: "Active",
        createdAt: new Date().toISOString(),
      };

      const createdParent = await createParent(newParent);

      setParents((prev) => [createdParent, ...prev]);
      setCurrentPage(1);
      setShowModal(false);
    } catch (err) {
      setError(err.message || "Unable to add parent.");
    } finally {
      setSaving(false);
    }
  };

  // Delete parent
  const handleDeleteParent = async (parent) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${parent.name}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(parent.id);
      setError("");

      await deleteParentById(parent.id);

      setParents((prev) =>
        prev.filter((item) => item.id !== parent.id)
      );

      setSelectedParent(null);
      setCurrentPage((page) =>
        Math.min(
          page,
          Math.max(
            1,
            Math.ceil(
              (filteredParents.length - 1) / ITEMS_PER_PAGE
            )
          )
        )
      );
    } catch (err) {
      setError(err.message || "Unable to delete parent.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Parents
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage parent information and their associated students.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
        >
          <Plus size={17} />
          Add Parent
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{error}</span>
          <button
            onClick={fetchParents}
            className="shrink-0 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Parents Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Parents
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage registered parent records.
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by parent name, email, phone or student..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-violet-500"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Parent",
                  "Contact",
                  "Relationship",
                  "Student",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
                      <p className="text-sm text-slate-500">
                        Loading parents...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedParents.length > 0 ? (
                paginatedParents.map((parent) => (
                  <tr
                    key={parent.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    {/* Parent */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
                          {getInitials(parent.name)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {parent.name || "-"}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            ID: {parent.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail size={14} className="text-slate-400" />
                        {parent.email || "-"}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <Phone size={13} className="text-slate-400" />
                        {parent.phone || "-"}
                      </p>
                    </td>

                    {/* Relationship */}
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                        {parent.relation || parent.relationship || "Parent"}
                      </span>
                    </td>

                    {/* Student */}
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <GraduationCap
                          size={16}
                          className="text-violet-500"
                        />
                        {getStudentName(parent)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {parent.studentAdmissionNo || ""}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          parent.status === "Active"
                            ? "bg-emerald-50 text-emerald-600"
                            : parent.status === "Inactive"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {parent.status || "Unknown"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSelectedParent(parent)}
                          title="View parent"
                          className="rounded-lg p-2 text-slate-400 hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => handleDeleteParent(parent)}
                          disabled={deletingId === parent.id}
                          title="Delete parent"
                          className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          {deletingId === parent.id ? (
                            <span className="block h-4 w-4 animate-spin rounded-full border-2 border-red-300 border-t-red-600" />
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center">
                    <Users
                      size={32}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-medium text-slate-700">
                      No parents found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-medium text-slate-700">
              {filteredParents.length === 0
                ? 0
                : (currentPage - 1) * ITEMS_PER_PAGE + 1}
              {" - "}
              {Math.min(
                currentPage * ITEMS_PER_PAGE,
                filteredParents.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-medium text-slate-700">
              {filteredParents.length}
            </span>{" "}
            parents
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-3 text-sm font-medium text-slate-700">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Parent Modal */}
      {showModal && (
        <ParentModal
          onClose={() => setShowModal(false)}
          onSave={handleAddParent}
          saving={saving}
        />
      )}

      {/* Parent Details Modal */}
      {selectedParent && (
        <ParentDetailsModal
          parent={selectedParent}
          onClose={() => setSelectedParent(null)}
        />
      )}
    </div>
  );
}
