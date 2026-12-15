import API from "./api";
import { requireList } from "./responseValidation";

export const getNotifications = () =>
  API.get("/notifications").then(requireList);

export const markAsRead = (id) =>
  API.put(`/notifications/read/${id}`);