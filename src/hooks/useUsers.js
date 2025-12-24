import { useEffect, useState } from "react";
import { getUsers } from "../api/usersApi";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        const data = await getUsers(controller.signal);
        setUsers(data);
      } catch (err) {
        // ✅ Ignore AbortError
        if (err.name !== "AbortError") {
          console.error("Users fetch error:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    return () => controller.abort();
  }, []);

  return { users, loading };
};
