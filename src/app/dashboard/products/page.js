"use client";

import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Loader from "@/components/ui/Loader";
import SearchBar from "@/features/leads/components/SearchBar";
import ProductTable from "@/features/products/components/ProductTable";
import useProducts from "@/hooks/useProducts";

export default function ProductsPage() {
  const {
    filteredProducts,
    searchTerm,
    setSearchTerm,
    loading,
    error
  } = useProducts();

  if (loading) {
    return <Loader />;
  }

  if (error) {
  return <ErrorState message={error} />;
}

  if (filteredProducts.length === 0) {
    return <EmptyState message="No Products Found" />;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Products
      </h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
      />

      <ProductTable
        products={filteredProducts}
      />
    </div>
  );
}