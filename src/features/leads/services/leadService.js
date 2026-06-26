import api from "@/services/api";


export const getLeads = async () => {
  const users = await api.get("/users");

  return users.data;
}