"use client";

import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Loader from "@/components/ui/Loader";
import SearchBar from "@/features/users/components/SearchBar";
import UserTable from "@/features/users/components/UserTable";
import useUsers from "@/hooks/useUsers";

export default function UsersPage() {
  const { filteredUsers, searchTerm, setSearchTerm, loading,error } = useUsers();

  if (loading) {
    return <Loader />;
  }

  if (error) {
  return <ErrorState message={error} />;
}

  if (filteredUsers.length === 0) {
    return <EmptyState message="No Users Found" />;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Users</h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
      />

      <UserTable users={filteredUsers} />
    </div>
  );
}
