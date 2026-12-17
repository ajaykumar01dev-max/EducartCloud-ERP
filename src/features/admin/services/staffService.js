
const API_URL = "http://localhost:5000/staff";

// Fetch all staff
export const getStaff = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch staff records.");
  }

  return response.json();
};

// Add staff member
export const createStaff = async (staffData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(staffData),
  });

  if (!response.ok) {
    throw new Error("Unable to add staff member.");
  }

  return response.json();
};

// Delete staff member
export const deleteStaffById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Unable to delete staff member.");
  }

  return true;
};
