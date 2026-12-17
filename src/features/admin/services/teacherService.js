
const API_URL = "http://localhost:5000/teachers";

// Fetch all teachers
export const getTeachers = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch teachers.");
  }

  return response.json();
};

// Add a teacher
export const createTeacher = async (teacherData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(teacherData),
  });

  if (!response.ok) {
    throw new Error("Unable to add teacher.");
  }

  return response.json();
};

// Delete a teacher
export const deleteTeacherById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Unable to delete teacher.");
  }

  return true;
};
