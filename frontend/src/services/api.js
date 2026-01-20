import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const submitFeedback = (data) =>
  API.post("/feedback", data);

export const getFeedback = () =>
  API.get("/feedback");

export const updateFeedback = (id, data) =>
  API.put(`/feedback/${id}`, data);

export const deleteFeedback = (id) =>
  API.delete(`/feedback/${id}`);
