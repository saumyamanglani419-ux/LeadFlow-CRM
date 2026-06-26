import api from "@/services/api";

export const loginUser = async (data) => {
  const res = await api.post("/auth/login", data);
  console.log(res.data);
  return res.data;
};
