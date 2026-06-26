export default function UserRow({ user }) {
  return (
    <tr className="border-t">
      <td className="p-3">{user.firstName}</td>
      <td className="p-3">{user.email}</td>
      <td className="p-3">{user.age}</td>
    </tr>
  );
}