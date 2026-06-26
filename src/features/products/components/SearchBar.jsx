export default function SearchBar({
  searchTerm,
  onSearchChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={onSearchChange}
      className="w-full p-3 mb-6 border rounded-lg"
    />
  );
}