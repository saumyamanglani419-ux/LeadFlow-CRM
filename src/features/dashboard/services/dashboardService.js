import api from "@/services/api";

export const getDashboardStats = async () => {
  const [users, products, leads] = await Promise.all([
    api.get("/users"),
    api.get("/products"),
    api.get("/todos"),
  ]);

  return {
    totalUsers: users.data.total,
    totalProducts: products.data.total,
    totalLeads: leads.data.total,
  };
};