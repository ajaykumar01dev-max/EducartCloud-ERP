import { Routes, Route, Navigate } from "react-router-dom";
import TeacherLayout from "../features/teacher/components/layout/TeacherLayout";
import TeacherDashboard from "../features/teacher/pages/TeacherDashboard";
import MyClasses from "../features/teacher/pages/MyClasses";
import MyStudents from "../features/teacher/pages/MyStudents";
import MySubjects from "../features/teacher/pages/MySubjects";
import TimeTable from "../features/teacher/pages/TimeTable";
import UnderDevelopment from "../components/UnderDevelopment";

export default function TeacherRouts() {
    return (
        <Routes>
            <Route element={<TeacherLayout />}>

                <Route index element={<Navigate to="dashboard" replace />} />

                <Route path="dashboard" element={<TeacherDashboard />} />

                <Route path="classes" element={<MyClasses />} />
                <Route path="students" element={<MyStudents />} />
                <Route path="subjects" element={<MySubjects />} />
                <Route path="timetable" element={<TimeTable />} />

                {/* <Route path="attendance" element={<TeacherAttendance />} />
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

                <Route path="attendance" element={<UnderDevelopment />} />
                <Route path="homework" element={<UnderDevelopment />} />
                <Route path="assignments" element={<UnderDevelopment />} />
                <Route path="examinations" element={<UnderDevelopment />} />
                <Route path="results" element={<UnderDevelopment />} />
                <Route path="announcements" element={<UnderDevelopment />} />
                <Route path="notifications" element={<UnderDevelopment />} />
                <Route path="events" element={<UnderDevelopment />} />
                <Route path="leave-requests" element={<UnderDevelopment />} />
                <Route path="profile" element={<UnderDevelopment />} />
                <Route path="settings" element={<UnderDevelopment />} />
                <Route path="unauthorized" element={<Unauthorized />} />
                <Route path="*" element={<UnderDevelopment />} />
            </Route>
        </Routes>
    )
}
