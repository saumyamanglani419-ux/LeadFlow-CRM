export default function SearchBar({
  searchTerm,
  onSearchChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search users..."
      value={searchTerm}
      onChange={onSearchChange}
      className="w-full p-3 mb-6 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}