import { Routes, Route, Navigate } from "react-router-dom";
import TeacherLayout from "../features/teacher/components/layout/TeacherLayout";
import TeacherDashboard from "../features/teacher/pages/TeacherDashboard";

export default function TeacherRouts() {
    return (
        <Routes>
            <Route element={<TeacherLayout />}>

                <Route index element={<Navigate to="dashboard" replace />} />

                <Route path="dashboard" element={<TeacherDashboard />} />

                {/* <Route path="classes" element={<MyClasses />} />
        <Route path="students" element={<MyStudents />} />
        <Route path="subjects" element={<MySubjects />} />
        <Route path="timetable" element={<TeacherTimetable />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="homework" element={<TeacherHomework />} />
        <Route path="assignments" element={<TeacherAssignments />} />
        <Route path="examinations" element={<TeacherExaminations />} />
        <Route path="results" element={<TeacherResults />} />
        <Route path="announcements" element={<TeacherAnnouncements />} />
        <Route path="notifications" element={<TeacherNotifications />} />
        <Route path="events" element={<TeacherEvents />} />
        <Route path="leave-requests" element={<TeacherLeaveRequests />} />
        <Route path="profile" element={<TeacherProfile />} />
        <Route path="settings" element={<TeacherSettings />} /> */}
            </Route>
        </Routes>
    )
}
