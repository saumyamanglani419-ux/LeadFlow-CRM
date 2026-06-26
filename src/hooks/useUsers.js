import { getUsers } from "@/features/users/services/usersService";
import { useEffect, useState } from "react";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();

    //   console.log(data);

      setUsers(data.users);
    } catch (error) {
      console.log(error);
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return {
    filteredUsers,
    searchTerm,
    setSearchTerm,
    loading,
    error,
  };
}
