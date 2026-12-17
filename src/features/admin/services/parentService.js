
const API_URL = "http://localhost:5000/parents";

// Fetch all parents
export const getParents = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch parents.");
  }

  return response.json();
};

// Add a new parent
export const createParent = async (parentData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(parentData),
  });

  if (!response.ok) {
    throw new Error("Unable to add parent.");
  }

  return response.json();
};

// Delete a parent
export const deleteParentById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Unable to delete parent.");
  }

  return true;
};
