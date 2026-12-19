
import React, { useEffect, useState } from "react";
import { BookOpen, Users, Loader2 } from "lucide-react";

export default function MyClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyClasses = async () => {
      try {
        const user = JSON.parse(
          localStorage.getItem("user") || "null"
        );

        if (!user) {
          throw new Error("Please login first.");
        }

        // Fetch teachers and classes
        const [teacherResponse, classResponse] = await Promise.all([
          fetch("http://localhost:5000/teachers"),
          fetch("http://localhost:5000/classes"),
        ]);

        if (!teacherResponse.ok || !classResponse.ok) {
          throw new Error("Failed to fetch data.");
        }

        const teachers = await teacherResponse.json();
        const allClasses = await classResponse.json();

        // Find logged-in teacher using userId
        const teacher = teachers.find(
          (item) => item.userId === user.id
        );

        if (!teacher) {
          throw new Error(
            "Teacher profile not found. Check the userId mapping."
          );
        }

        // Find classes assigned to this teacher
        const assignedClasses = allClasses.filter(
          (item) => item.teacherId === teacher.id
        );

        setClasses(assignedClasses);
      } catch (err) {
        console.error("My Classes Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyClasses();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="animate-spin text-indigo-600" size={28} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-red-50 p-5 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          My Classes
        </h1>
        <p className="text-sm text-slate-500">
          View your assigned classes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {classes.length > 0 ? (
          classes.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <BookOpen size={24} />
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                {item.name}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Class ID: {item.id}
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <Users size={17} />
                <span>Assigned to you</span>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full rounded-xl bg-white p-8 text-center text-slate-500">
            No classes assigned to you.
          </p>
        )}
      </div>
    </div>
  );
}
