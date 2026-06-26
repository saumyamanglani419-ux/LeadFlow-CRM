export default function LeadRow({ lead }) {
  return (
    <tr className="border-t">
      <td className="p-3">{lead.firstName}</td>
      <td className="p-3">{lead.email}</td>
      <td className="p-3">{lead.phone}</td>
    </tr>
  );
}