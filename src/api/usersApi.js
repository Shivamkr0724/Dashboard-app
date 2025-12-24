export const getUsers = async (signal) => {
  const res = await fetch(
    "https://694ba6a726e870772068b18a.mockapi.io/userdetials",
    { signal }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};
