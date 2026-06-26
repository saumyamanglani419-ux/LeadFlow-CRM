import ProductRow from "./ProductRow";

export default function ProductTable({ products }) {
  return (
    <table className="w-full bg-white rounded-lg shadow overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">Title</th>
          <th className="p-3 text-left">Category</th>
          <th className="p-3 text-left">Price</th>
          <th className="p-3 text-left">Stock</th>
        </tr>
      </thead>

      <tbody>
  {products.map((product) => (
    <ProductRow
      key={product.id}
      product={product}
    />
  ))}
</tbody>
    </table>
  );
}