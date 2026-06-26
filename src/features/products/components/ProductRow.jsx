export default function ProductRow({ product }) {
  return (
    <tr className="border-t">
      <td className="p-3">{product.title}</td>
      <td className="p-3">{product.category}</td>
      <td className="p-3">${product.price}</td>
      <td className="p-3">{product.stock}</td>
    </tr>
  );
}