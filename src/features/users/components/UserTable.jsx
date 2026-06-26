import UserRow from "./UserRow";

export default function UserTable({ users }) {
  return (
    <table className="w-full bg-white rounded-lg shadow overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Email</th>
          <th className="p-3 text-left">Age</th>
        </tr>
      </thead>

     <tbody>
  {users.map((user) => (
    <UserRow key={user.id} user={user} />
  ))}
</tbody>
    </table>
  );
}