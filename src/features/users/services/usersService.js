import api from "@/services/api";


export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};