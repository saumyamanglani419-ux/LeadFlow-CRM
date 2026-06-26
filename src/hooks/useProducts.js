import { getProducts } from "@/features/products/services/productService";
import { useEffect, useState } from "react";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();

    //   console.log(data);

      setProducts(data.products);
    } catch (error) {
        setError("Failed to fetch leads");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return {
    filteredProducts,
    searchTerm,
    setSearchTerm,
    loading,
    error
  };
}