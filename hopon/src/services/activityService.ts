import api from "./api";

export const createActivity = async (data: any) => {
  const res = await api.post("/activities", data);
  return res.data;
};

export const getActivities = async () => {
  const res = await api.get("/activities");
  return res.data;
};
