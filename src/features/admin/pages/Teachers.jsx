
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
  BookOpen,
  BriefcaseBusiness,
} from "lucide-react";

import {
  getTeachers,
  createTeacher,
  deleteTeacherById,
} from "../services/teacherService";

const ITEMS_PER_PAGE = 6;

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  employeeId: "",
  department: "",
  qualification: "",
  experience: "",
  gender: "Male",
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "TC";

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

// Add teacher modal
function TeacherModal({ onClose, onSave, saving }) {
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
              Add New Teacher
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter teacher information below.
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
              Teacher Name
            </label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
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
                placeholder="teacher@email.com"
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Employee ID
              </label>
              <input
                required
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
                placeholder="EMP-001"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Department / Subject
              </label>
              <input
                required
                name="department"
                value={form.department}
                onChange={handleChange}
                placeholder="Mathematics"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Qualification
              </label>
              <input
                name="qualification"
                value={form.qualification}
                onChange={handleChange}
                placeholder="M.Sc, B.Ed"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Experience (Years)
              </label>
              <input
                type="number"
                min="0"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="5"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Gender
            </label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Teacher"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Teacher details modal
function TeacherDetailsModal({ teacher, onClose }) {
  const details = [
    ["Employee ID", teacher.employeeId],
    ["Email", teacher.email],
    ["Phone", teacher.phone],
    ["Department", teacher.department],
    ["Qualification", teacher.qualification],
    ["Experience", teacher.experienceYears != null
      ? `${teacher.experienceYears} Years`
      : "-"],
    ["Gender", teacher.gender],
    ["Status", teacher.status],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Teacher Details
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
            {getInitials(teacher.name)}
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              {teacher.name}
            </h3>
            <p className="text-sm text-slate-500">
              {teacher.employeeId || "Teacher"}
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
                {value ?? "-"}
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

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Fetch teachers
  const fetchTeachers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTeachers();

      if (!Array.isArray(data)) {
        throw new Error("Invalid teachers response from server.");
      }

      setTeachers(data);
    } catch (err) {
      setError(err.message || "Unable to load teachers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Search and filters
  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const searchValue = search.toLowerCase();

      const matchesSearch = [
        teacher.name,
        teacher.email,
        teacher.phone,
        teacher.employeeId,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchValue)
      );

      const matchesDepartment =
        departmentFilter === "All Departments" ||
        teacher.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        teacher.status === statusFilter;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus
      );
    });
  }, [teachers, search, departmentFilter, statusFilter]);

  // Department options from API data
  const departments = useMemo(
    () => [
      ...new Set(
        teachers
          .map((teacher) => teacher.department)
          .filter(Boolean)
      ),
    ],
    [teachers]
  );

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTeachers.length / ITEMS_PER_PAGE)
  );

  const paginatedTeachers = filteredTeachers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Statistics
  const activeCount = teachers.filter(
    (teacher) => teacher.status === "Active"
  ).length;

  const inactiveCount = teachers.filter(
    (teacher) => teacher.status === "Inactive"
  ).length;

  const today = new Date().toDateString();

  const newTeachers = teachers.filter((teacher) => {
    const date = new Date(teacher.createdAt);

    return (
      teacher.createdAt &&
      !Number.isNaN(date.getTime()) &&
      date.toDateString() === today
    );
  }).length;

  const stats = [
    {
      title: "Total Teachers",
      value: teachers.length,
      icon: Users,
      color: "bg-violet-100 text-violet-600",
    },
    {
      title: "Active Teachers",
      value: activeCount,
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Inactive Teachers",
      value: inactiveCount,
      icon: UserX,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "New Teachers Today",
      value: newTeachers,
      icon: UserPlus,
      color: "bg-blue-100 text-blue-600",
    },
  ];

  // Add teacher
  const handleAddTeacher = async (form) => {
    try {
      setSaving(true);
      setError("");

      const newTeacher = {
        ...form,
        experience: Number(form.experience || 0),
        status: "Active",
        createdAt: new Date().toISOString(),
      };

      const createdTeacher = await createTeacher(newTeacher);

      setTeachers((prev) => [createdTeacher, ...prev]);
      setCurrentPage(1);
      setShowModal(false);
    } catch (err) {
      setError(err.message || "Unable to add teacher.");
    } finally {
      setSaving(false);
    }
  };

  // Delete teacher
  const handleDeleteTeacher = async (teacher) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${teacher.name}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(teacher.id);
      setError("");

      await deleteTeacherById(teacher.id);

      setTeachers((prev) =>
        prev.filter((item) => item.id !== teacher.id)
      );

      setSelectedTeacher(null);
    } catch (err) {
      setError(err.message || "Unable to delete teacher.");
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
            Teachers
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage teaching staff, departments and teacher records.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
        >
          <Plus size={17} />
          Add Teacher
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <span>{error}</span>
          <button
            onClick={fetchTeachers}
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

      {/* Teachers Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Teachers
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage registered teaching staff.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 md:flex-row">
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
              placeholder="Search by name, email, phone or employee ID..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-violet-500"
            >
              <option>All Departments</option>
              {departments.map((department) => (
                <option key={department}>{department}</option>
              ))}
            </select>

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
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Teacher",
                  "Employee ID",
                  "Department",
                  "Contact",
                  "Experience",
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
                  <td colSpan="7" className="py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
                      <p className="text-sm text-slate-500">
                        Loading teachers...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedTeachers.length > 0 ? (
                paginatedTeachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    {/* Teacher */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
                          {getInitials(teacher.name)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {teacher.name || "-"}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {teacher.qualification || "Teacher"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Employee ID */}
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {teacher.employeeId || "-"}
                    </td>

                    {/* Department */}
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <BookOpen size={15} className="text-violet-500" />
                        {teacher.department || "-"}
                      </p>
                    </td>

                    {/* Contact */}
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail size={14} className="text-slate-400" />
                        {teacher.email || "-"}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                        <Phone size={13} className="text-slate-400" />
                        {teacher.phone || "-"}
                      </p>
                    </td>

                    {/* Experience */}
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-2 text-sm text-slate-600">
                        <BriefcaseBusiness
                          size={15}
                          className="text-slate-400"
                        />
                        {teacher.experience != null
                          ? `${teacher.experience} Years`
                          : "-"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          teacher.status === "Active"
                            ? "bg-emerald-50 text-emerald-600"
                            : teacher.status === "Inactive"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {teacher.status || "Unknown"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSelectedTeacher(teacher)}
                          title="View teacher"
                          className="rounded-lg p-2 text-slate-400 hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => handleDeleteTeacher(teacher)}
                          disabled={deletingId === teacher.id}
                          title="Delete teacher"
                          className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          {deletingId === teacher.id ? (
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
                  <td colSpan="7" className="py-12 text-center">
                    <Users
                      size={32}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-medium text-slate-700">
                      No teachers found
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
              {filteredTeachers.length === 0
                ? 0
                : (currentPage - 1) * ITEMS_PER_PAGE + 1}
              {" - "}
              {Math.min(
                currentPage * ITEMS_PER_PAGE,
                filteredTeachers.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-medium text-slate-700">
              {filteredTeachers.length}
            </span>{" "}
            teachers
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

      {/* Add Teacher Modal */}
      {showModal && (
        <TeacherModal
          onClose={() => setShowModal(false)}
          onSave={handleAddTeacher}
          saving={saving}
        />
      )}

      {/* Teacher Details Modal */}
      {selectedTeacher && (
        <TeacherDetailsModal
          teacher={selectedTeacher}
          onClose={() => setSelectedTeacher(null)}
        />
      )}
    </div>
  );
}
